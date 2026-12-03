import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

let tablaVerificada = false;

function sanitizarUrlFoto(valor) {
  if (!valor || typeof valor !== "string") return null;
  const limpia = valor.trim();
  if (
    limpia.startsWith("http://") ||
    limpia.startsWith("https://") ||
    limpia.startsWith("data:image/")
  ) {
    return limpia;
  }
  return null;
}

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({ error: "Falta configurar DATABASE_URL en Vercel" });
  }

  try {
    if (!tablaVerificada) {
      await pool.query("ALTER TABLE jornadas ADD COLUMN IF NOT EXISTS direccion_fin TEXT");
      await pool.query(`
        CREATE TABLE IF NOT EXISTS jornadas_auditoria (
          id BIGSERIAL PRIMARY KEY,
          jornada_id TEXT NOT NULL,
          empleado_id TEXT,
          empleado_nombre TEXT,
          usuario_nombre TEXT NOT NULL,
          usuario_identificador TEXT,
          usuario_rol TEXT,
          motivo TEXT NOT NULL,
          valores_anteriores JSONB NOT NULL,
          valores_nuevos JSONB NOT NULL,
          creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      tablaVerificada = true;
    }

    // CONSULTAR JORNADAS
    if (req.method === "GET") {
      const { empleadoId, estado } = req.query;
      let query = "SELECT * FROM jornadas WHERE 1=1";
      const params = [];

      if (empleadoId) {
        params.push(String(empleadoId));
        query += ` AND empleado_id = $${params.length}`;
      }

      if (estado) {
        params.push(String(estado));
        query += ` AND estado = $${params.length}`;
      }

      query += " ORDER BY fecha DESC, hora_inicio DESC";
      const result = await pool.query(query, params);
      return res.status(200).json(result.rows);
    }

    // CREAR / GUARDAR / CERRAR JORNADA VIA POST
    if (req.method === "POST") {
      const j = req.body || {};
      if (!j.id || !j.empleadoId || !j.fecha || !j.cliente || !j.direccion || !j.horaInicio) {
        return res.status(400).json({ error: "Faltan campos obligatorios de la jornada" });
      }

      const fotosNovNormalizadas = Array.isArray(j.fotosNovedades)
        ? j.fotosNovedades.map(sanitizarUrlFoto).filter(Boolean)
        : [];

      const calculoNormalizado =
        j.calculo && typeof j.calculo === "object" ? JSON.stringify(j.calculo) : null;

      const salarioGuardar = Number(j.salario) > 0 ? Number(j.salario) : 1753000;
      const fotoInicioUrl = sanitizarUrlFoto(j.fotoInicio);
      const fotoFinUrl = sanitizarUrlFoto(j.fotoFin);
      const direccionFinVal =
        j.direccionFin !== undefined && j.direccionFin !== null && String(j.direccionFin).trim() !== ""
          ? String(j.direccionFin).trim()
          : null;

      const sql = `
        INSERT INTO jornadas (
          id, empleado_id, empleado_nombre, salario, fecha, mes_clave,
          cliente, direccion, direccion_fin, hora_inicio, foto_inicio, estado,
          hora_fin, foto_fin, almuerzo_min, observaciones,
          fotos_novedades, calculo, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11, $12,
          $13, $14, $15, $16,
          $17::jsonb, $18::jsonb, NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          empleado_id = EXCLUDED.empleado_id,
          empleado_nombre = EXCLUDED.empleado_nombre,
          salario = EXCLUDED.salario,
          fecha = EXCLUDED.fecha,
          mes_clave = EXCLUDED.mes_clave,
          cliente = EXCLUDED.cliente,
          direccion = EXCLUDED.direccion,
          direccion_fin = COALESCE(EXCLUDED.direccion_fin, jornadas.direccion_fin),
          hora_inicio = EXCLUDED.hora_inicio,
          foto_inicio = COALESCE(EXCLUDED.foto_inicio, jornadas.foto_inicio),
          estado = EXCLUDED.estado,
          hora_fin = EXCLUDED.hora_fin,
          foto_fin = COALESCE(EXCLUDED.foto_fin, jornadas.foto_fin),
          almuerzo_min = EXCLUDED.almuerzo_min,
          observaciones = EXCLUDED.observaciones,
          fotos_novedades = EXCLUDED.fotos_novedades,
          calculo = EXCLUDED.calculo,
          updated_at = NOW()
        RETURNING *;
      `;

      const values = [
        String(j.id),
        String(j.empleadoId),
        String(j.empleadoNombre || ""),
        salarioGuardar,
        String(j.fecha),
        String(j.mesClave || String(j.fecha).slice(0, 7)),
        String(j.cliente),
        String(j.direccion),
        direccionFinVal,
        String(j.horaInicio),
        fotoInicioUrl,
        String(j.estado || "abierta"),
        j.horaFin || null,
        fotoFinUrl,
        j.almuerzoMin === null || j.almuerzoMin === undefined ? 0 : Number(j.almuerzoMin),
        String(j.observaciones || ""),
        JSON.stringify(fotosNovNormalizadas),
        calculoNormalizado,
      ];

      const result = await pool.query(sql, values);
      return res.status(200).json({ ok: true, jornada: result.rows[0] });
    }

    // CORREGIR JORNADA CERRADA + HISTORIAL DE AUDITORÍA
    if (req.method === "PATCH") {
      const j = req.body || {};
      const motivo = String(j.motivoEdicion || "").trim();
      const usuario = j.usuarioEdicion || {};
      const almuerzo = Number(j.almuerzoMin);
      if (!j.id || !j.horaInicio || !j.horaFin || !Number.isInteger(almuerzo) ||
          almuerzo < 0 || almuerzo > 720 || !motivo || !String(usuario.nombre || "").trim()) {
        return res.status(400).json({ error: "Faltan datos válidos para la corrección." });
      }
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const consulta = await client.query("SELECT * FROM jornadas WHERE id = $1 FOR UPDATE", [String(j.id)]);
        if (!consulta.rows.length) {
          await client.query("ROLLBACK");
          return res.status(404).json({ error: "No se encontró la jornada." });
        }
        const anterior = consulta.rows[0];
        if (anterior.estado !== "cerrada") {
          await client.query("ROLLBACK");
          return res.status(409).json({ error: "Solo se pueden editar jornadas cerradas." });
        }
        const calculoJson = j.calculo && typeof j.calculo === "object" ? JSON.stringify(j.calculo) : null;
        const actualizada = await client.query(`
          UPDATE jornadas
          SET hora_inicio = $2, hora_fin = $3, almuerzo_min = $4,
              calculo = $5::jsonb, updated_at = NOW()
          WHERE id = $1
          RETURNING *
        `, [String(j.id), String(j.horaInicio), String(j.horaFin), almuerzo, calculoJson]);
        const nueva = actualizada.rows[0];
        await client.query(`
          INSERT INTO jornadas_auditoria (
            jornada_id, empleado_id, empleado_nombre, usuario_nombre,
            usuario_identificador, usuario_rol, motivo, valores_anteriores, valores_nuevos
          ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb)
        `, [
          String(j.id), String(anterior.empleado_id || ""), String(anterior.empleado_nombre || ""),
          String(usuario.nombre).trim(), String(usuario.identificador || ""), String(usuario.rol || ""),
          motivo,
          JSON.stringify({ hora_inicio: anterior.hora_inicio, hora_fin: anterior.hora_fin, almuerzo_min: anterior.almuerzo_min, calculo: anterior.calculo }),
          JSON.stringify({ hora_inicio: nueva.hora_inicio, hora_fin: nueva.hora_fin, almuerzo_min: nueva.almuerzo_min, calculo: nueva.calculo })
        ]);
        await client.query("COMMIT");
        return res.status(200).json({ ok: true, jornada: nueva });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    // ELIMINAR JORNADA
    if (req.method === "DELETE") {
      const id = req.query?.id || req.body?.id;
      if (!id) {
        return res.status(400).json({ error: "Falta el id de la jornada a eliminar" });
      }
      await pool.query("DELETE FROM jornadas WHERE id = $1", [String(id)]);
      return res.status(200).json({ ok: true, deletedId: String(id) });
    }

    return res.status(405).json({ error: "Método no permitido" });
  } catch (err) {
    console.error("Error en /api/jornadas:", err);
    return res.status(500).json({ error: "Error interno del servidor", detail: err.message });
  }
}
