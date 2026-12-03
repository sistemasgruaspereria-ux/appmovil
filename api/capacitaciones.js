import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

function esIdValido(valor) {
  const num = Number(valor);
  return Number.isInteger(num) && num > 0;
}

function esUrlValida(url) {
  if (!url || typeof url !== "string") return false;
  const limpia = url.trim();
  return limpia.startsWith("http://") || limpia.startsWith("https://");
}

function formatearFechaHoraBogota(fechaBase) {
  if (!fechaBase) return { fechaRespuesta: "", horaRespuesta: "" };
  const fechaObj = new Date(fechaBase);
  if (Number.isNaN(fechaObj.getTime())) {
    return { fechaRespuesta: "", horaRespuesta: "" };
  }

  const partesFecha = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(fechaObj);

  const partesHora = new Intl.DateTimeFormat("es-CO", {
    timeZone: "America/Bogota",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(fechaObj);

  return {
    fechaRespuesta: partesFecha,
    horaRespuesta: partesHora,
  };
}

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({
      error: "Falta configurar DATABASE_URL en Vercel",
    });
  }

  try {
    // CONSULTAR CAPACITACIONES
    if (req.method === "GET") {
      const { id, empleadoId, estado } = req.query;

      if (id !== undefined) {
        if (!esIdValido(id)) {
          return res.status(400).json({ error: "ID de capacitación no válido" });
        }
        const capIdNum = Number(id);

        const cap = await pool.query(
          `SELECT * FROM capacitaciones
           WHERE id = $1 AND estado <> 'eliminada'`,
          [capIdNum]
        );
        if (!cap.rows.length) {
          return res.status(404).json({
            error: "Capacitación no encontrada",
          });
        }

        const capacitacion = cap.rows[0];
        const archivos = await pool.query(
          `SELECT * FROM capacitacion_archivos
           WHERE capacitacion_id = $1
           ORDER BY id ASC`,
          [capIdNum]
        );

        const preguntas = await pool.query(
          `SELECT p.id, p.pregunta, p.orden,
              COALESCE(
                json_agg(
                  json_build_object(
                    'id', o.id,
                    'opcion', o.opcion,
                    'puntaje', o.puntaje,
                    'orden', o.orden
                  ) ORDER BY o.orden
                ) FILTER (WHERE o.id IS NOT NULL),
                '[]'
              ) AS opciones
           FROM capacitacion_preguntas p
           LEFT JOIN capacitacion_opciones o
             ON o.pregunta_id = p.id
           WHERE p.capacitacion_id = $1
           GROUP BY p.id
           ORDER BY p.orden`,
          [capIdNum]
        );

        const destinatarios = await pool.query(
          `SELECT * FROM capacitacion_destinatarios
           WHERE capacitacion_id = $1
           ORDER BY empleado_nombre`,
          [capIdNum]
        );

        const respuestasQuery = await pool.query(
          `SELECT
              r.id,
              r.destinatario_id,
              r.puntos_obtenidos,
              r.puntos_maximos,
              r.porcentaje,
              r.creado_en,
              d.empleado_id,
              d.empleado_nombre,
              d.empleado_cargo,
              d.completado_en,
              COALESCE(
                json_agg(
                  json_build_object(
                    'preguntaId', det.pregunta_id,
                    'preguntaTexto', pr.pregunta,
                    'opcionId', det.opcion_id,
                    'respuestaTexto', op.opcion,
                    'puntaje', det.puntaje_obtenido
                  )
                ) FILTER (WHERE det.id IS NOT NULL),
                '[]'
              ) AS respuestas
           FROM capacitacion_respuestas r
           JOIN capacitacion_destinatarios d
             ON d.id = r.destinatario_id
           LEFT JOIN capacitacion_respuesta_detalle det
             ON det.respuesta_id = r.id
           LEFT JOIN capacitacion_preguntas pr
             ON pr.id = det.pregunta_id
           LEFT JOIN capacitacion_opciones op
             ON op.id = det.opcion_id
           WHERE d.capacitacion_id = $1
           GROUP BY
             r.id, r.destinatario_id, r.puntos_obtenidos,
             r.puntos_maximos, r.porcentaje, r.creado_en,
             d.empleado_id, d.empleado_nombre, d.empleado_cargo, d.completado_en
           ORDER BY COALESCE(d.completado_en, r.creado_en) DESC`,
          [capIdNum]
        );

        const respuestas = respuestasQuery.rows.map((row) => {
          const fechaBase = row.completado_en || row.creado_en;
          const { fechaRespuesta, horaRespuesta } = formatearFechaHoraBogota(fechaBase);
          return {
            ...row,
            fechaRespuesta,
            horaRespuesta,
          };
        });

        return res.status(200).json({
          capacitacion,
          archivos: archivos.rows,
          preguntas: preguntas.rows,
          destinatarios: destinatarios.rows,
          respuestas,
        });
      }

      if (empleadoId) {
        const result = await pool.query(
          `SELECT c.*, d.id AS destinatario_id,
              d.estado AS estado_empleado,
              d.empleado_cargo
           FROM capacitacion_destinatarios d
           JOIN capacitaciones c
             ON c.id = d.capacitacion_id
           WHERE d.empleado_id = $1
             AND c.estado = 'activa'
             AND COALESCE(d.estado, 'pendiente') <> 'completada'
           ORDER BY c.fecha_evaluacion ASC`,
          [String(empleadoId)]
        );
        return res.status(200).json(result.rows);
      }

      let sql = `
        SELECT c.*,
          COUNT(d.id)::int AS total_empleados,
          COUNT(d.id) FILTER (
            WHERE d.estado = 'completada'
          )::int AS completadas
        FROM capacitaciones c
        LEFT JOIN capacitacion_destinatarios d
          ON d.capacitacion_id = c.id
        WHERE c.estado = 'activa'
      `;
      const params = [];

      if (estado === "finalizadas") {
        sql += ` GROUP BY c.id
          HAVING COUNT(d.id) > 0
          AND COUNT(d.id) FILTER (
            WHERE d.estado = 'completada'
          ) = COUNT(d.id)
          ORDER BY c.creado_en DESC`;
      } else {
        sql += ` GROUP BY c.id
          ORDER BY c.creado_en DESC`;
      }

      const result = await pool.query(sql, params);
      return res.status(200).json(result.rows);
    }

    // CREAR CAPACITACIÓN / RESPONDER / EDITAR / ELIMINAR VIA POST
    if (req.method === "POST") {
      const body = req.body || {};

      if (body.accion === "crear") {
        const c = body.capacitacion || {};
        const destinatarios = body.destinatarios || [];
        const archivos = body.archivos || [];
        const preguntas = body.preguntas || [];

        if (
          !c.titulo ||
          !c.fechaEvaluacion ||
          !["operarios", "administrativos", "todos"].includes(c.audiencia)
        ) {
          return res.status(400).json({
            error: "Faltan datos obligatorios de la capacitación",
          });
        }
        if (!destinatarios.length) {
          return res.status(400).json({
            error: "Debes asignar al menos un empleado",
          });
        }
        if (!preguntas.length) {
          return res.status(400).json({
            error: "Debes crear al menos una pregunta",
          });
        }

        const client = await pool.connect();
        try {
          await client.query("BEGIN");
          const nueva = await client.query(
            `INSERT INTO capacitaciones
              (titulo, descripcion, contenido, audiencia,
               fecha_evaluacion, creado_por)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [
              String(c.titulo).trim(),
              c.descripcion || "",
              c.contenido || "",
              c.audiencia,
              c.fechaEvaluacion,
              c.creadoPor || "",
            ]
          );
          const cap = nueva.rows[0];

          for (const d of destinatarios) {
            await client.query(
              `INSERT INTO capacitacion_destinatarios
                (capacitacion_id, empleado_id,
                 empleado_nombre, empleado_cargo, etiqueta)
               VALUES ($1, $2, $3, $4, $5)
               ON CONFLICT (capacitacion_id, empleado_id)
               DO NOTHING`,
              [
                cap.id,
                String(d.empleadoId),
                d.empleadoNombre,
                d.empleadoCargo,
                d.etiqueta,
              ]
            );
          }

          for (const a of archivos) {
            if (!esUrlValida(a.url) || !["imagen", "video"].includes(a.tipo)) {
              throw new Error("Archivo multimedia no válido");
            }
            await client.query(
              `INSERT INTO capacitacion_archivos
                (capacitacion_id, tipo, url, nombre)
               VALUES ($1, $2, $3, $4)`,
              [cap.id, a.tipo, a.url.trim(), a.nombre || ""]
            );
          }

          for (let i = 0; i < preguntas.length; i++) {
            const p = preguntas[i];
            if (
              !p.pregunta ||
              !Array.isArray(p.opciones) ||
              p.opciones.length < 2
            ) {
              throw new Error("Cada pregunta necesita al menos dos opciones");
            }
            const pregunta = await client.query(
              `INSERT INTO capacitacion_preguntas
                (capacitacion_id, pregunta, orden)
               VALUES ($1, $2, $3)
               RETURNING id`,
              [cap.id, String(p.pregunta).trim(), i + 1]
            );

            for (let j = 0; j < p.opciones.length; j++) {
              const o = p.opciones[j];
              if (!o.opcion || !Number.isFinite(Number(o.puntaje))) {
                throw new Error("Hay una opción o puntaje no válido");
              }
              await client.query(
                `INSERT INTO capacitacion_opciones
                  (pregunta_id, opcion, puntaje, orden)
                 VALUES ($1, $2, $3, $4)`,
                [
                  pregunta.rows[0].id,
                  String(o.opcion).trim(),
                  Number(o.puntaje),
                  j + 1,
                ]
              );
            }
          }

          await client.query("COMMIT");
          return res.status(201).json({
            ok: true,
            capacitacion: cap,
          });
        } catch (error) {
          await client.query("ROLLBACK");
          throw error;
        } finally {
          client.release();
        }
      }

      if (body.accion === "responder") {
        const { destinatarioId, capacitacionId, empleadoId, respuestas } = body;
        if (!Array.isArray(respuestas) || (!destinatarioId && (!capacitacionId || !empleadoId))) {
          return res.status(400).json({
            error: "Faltan los datos de la evaluación",
          });
        }

        const client = await pool.connect();
        try {
          await client.query("BEGIN");
          const destino = destinatarioId
            ? await client.query(
                `SELECT * FROM capacitacion_destinatarios
                 WHERE id = $1 FOR UPDATE`,
                [destinatarioId]
              )
            : await client.query(
                `SELECT * FROM capacitacion_destinatarios
                 WHERE capacitacion_id = $1 AND empleado_id = $2 FOR UPDATE`,
                [capacitacionId, String(empleadoId)]
              );

          if (!destino.rows.length) {
            await client.query("ROLLBACK");
            return res.status(404).json({
              error: "Asignación no encontrada",
            });
          }

          const filaDestino = destino.rows[0];
          const destinoIdReal = filaDestino.id;
          if (filaDestino.estado === "completada") {
            await client.query("ROLLBACK");
            return res.status(409).json({
              error: "Esta evaluación ya fue enviada",
            });
          }

          const capId = filaDestino.capacitacion_id;
          const preguntas = await client.query(
            `SELECT p.id,
                MAX(o.puntaje) AS maximo
             FROM capacitacion_preguntas p
             JOIN capacitacion_opciones o
               ON o.pregunta_id = p.id
             WHERE p.capacitacion_id = $1
             GROUP BY p.id`,
            [capId]
          );

          if (respuestas.length !== preguntas.rows.length) {
            throw new Error("Debes responder todas las preguntas");
          }

          let puntos = 0;
          let maximos = 0;
          const detalles = [];

          for (const p of preguntas.rows) {
            const respuesta = respuestas.find(
              (r) => String(r.preguntaId) === String(p.id)
            );
            if (!respuesta) {
              throw new Error("Falta una respuesta");
            }
            const opcion = await client.query(
              `SELECT o.id, o.puntaje
               FROM capacitacion_opciones o
               JOIN capacitacion_preguntas p
                 ON p.id = o.pregunta_id
               WHERE o.id = $1
                 AND p.id = $2
                 AND p.capacitacion_id = $3`,
              [respuesta.opcionId, p.id, capId]
            );
            if (!opcion.rows.length) {
              throw new Error("Una opción seleccionada no es válida");
            }
            const puntaje = Number(opcion.rows[0].puntaje);
            puntos += puntaje;
            maximos += Number(p.maximo);
            detalles.push({
              preguntaId: p.id,
              opcionId: opcion.rows[0].id,
              puntaje,
            });
          }

          const porcentaje = maximos > 0 ? (puntos / maximos) * 100 : 0;
          const resultado = await client.query(
            `INSERT INTO capacitacion_respuestas
              (destinatario_id, puntos_obtenidos,
               puntos_maximos, porcentaje)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [destinoIdReal, puntos, maximos, porcentaje]
          );

          for (const d of detalles) {
            await client.query(
              `INSERT INTO capacitacion_respuesta_detalle
                (respuesta_id, pregunta_id, opcion_id,
                 puntaje_obtenido)
               VALUES ($1, $2, $3, $4)`,
              [
                resultado.rows[0].id,
                d.preguntaId,
                d.opcionId,
                d.puntaje,
              ]
            );
          }

          await client.query(
            `UPDATE capacitacion_destinatarios
             SET estado = 'completada',
                 completado_en = NOW()
             WHERE id = $1`,
            [destinoIdReal]
          );

          await client.query("COMMIT");
          return res.status(201).json({
            ok: true,
            resultado: resultado.rows[0],
          });
        } catch (error) {
          await client.query("ROLLBACK");
          throw error;
        } finally {
          client.release();
        }
      }

      if (body.accion === "editar") {
        req.method = "PUT";
      } else if (body.accion === "eliminar") {
        req.method = "DELETE";
      } else {
        return res.status(400).json({
          error: "Acción POST no reconocida",
        });
      }
    }

    // EDITAR CAPACITACIÓN
    if (req.method === "PUT") {
      const body = req.body || {};
      const capObj = body.capacitacion || body;
      const capId = body.capacitacionId || body.id || capObj.id;
      const titulo = capObj.titulo;
      const descripcion = capObj.descripcion ?? "";
      const contenido = capObj.contenido ?? "";
      const audiencia = capObj.audiencia;
      const fechaEvaluacion = capObj.fechaEvaluacion || capObj.fecha_evaluacion;

      if (!capId || !esIdValido(capId) || !titulo || !fechaEvaluacion) {
        return res.status(400).json({
          error: "Faltan datos para editar",
        });
      }
      const capIdNum = Number(capId);

      const existe = await pool.query(
        `SELECT COUNT(*)::int AS total
         FROM capacitacion_respuestas r
         JOIN capacitacion_destinatarios d
           ON d.id = r.destinatario_id
         WHERE d.capacitacion_id = $1`,
        [capIdNum]
      );
      if (existe.rows[0].total > 0) {
        return res.status(409).json({
          error: "No se puede editar: ya existen evaluaciones enviadas",
        });
      }

      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const result = await client.query(
          `UPDATE capacitaciones
           SET titulo = $2,
               descripcion = $3,
               contenido = $4,
               audiencia = COALESCE($5, audiencia),
               fecha_evaluacion = $6,
               actualizado_en = NOW()
           WHERE id = $1 AND estado = 'activa'
           RETURNING *`,
          [capIdNum, String(titulo).trim(), descripcion, contenido, audiencia || null, fechaEvaluacion]
        );
        if (!result.rows.length) {
          await client.query("ROLLBACK");
          return res.status(404).json({
            error: "Capacitación no encontrada",
          });
        }

        if (Array.isArray(body.archivos)) {
          await client.query(
            `DELETE FROM capacitacion_archivos WHERE capacitacion_id = $1`,
            [capIdNum]
          );
          for (const a of body.archivos) {
            if (!esUrlValida(a.url) || !["imagen", "video"].includes(a.tipo)) {
              throw new Error("Archivo multimedia no válido");
            }
            await client.query(
              `INSERT INTO capacitacion_archivos
                (capacitacion_id, tipo, url, nombre)
               VALUES ($1, $2, $3, $4)`,
              [capIdNum, a.tipo, a.url.trim(), a.nombre || ""]
            );
          }
        }

        if (Array.isArray(body.preguntas) && body.preguntas.length > 0) {
          await client.query(
            `DELETE FROM capacitacion_preguntas WHERE capacitacion_id = $1`,
            [capIdNum]
          );
          for (let i = 0; i < body.preguntas.length; i++) {
            const p = body.preguntas[i];
            if (!p.pregunta || !Array.isArray(p.opciones) || p.opciones.length < 2) {
              throw new Error("Cada pregunta necesita al menos dos opciones");
            }
            const pregunta = await client.query(
              `INSERT INTO capacitacion_preguntas
                (capacitacion_id, pregunta, orden)
               VALUES ($1, $2, $3)
               RETURNING id`,
              [capIdNum, String(p.pregunta).trim(), i + 1]
            );
            for (let j = 0; j < p.opciones.length; j++) {
              const o = p.opciones[j];
              if (!o.opcion || !Number.isFinite(Number(o.puntaje))) {
                throw new Error("Hay una opción o puntaje no válido");
              }
              await client.query(
                `INSERT INTO capacitacion_opciones
                  (pregunta_id, opcion, puntaje, orden)
                 VALUES ($1, $2, $3, $4)`,
                [pregunta.rows[0].id, String(o.opcion).trim(), Number(o.puntaje), j + 1]
              );
            }
          }
        }

        if (Array.isArray(body.destinatarios) && body.destinatarios.length > 0 && audiencia) {
          await client.query(
            `DELETE FROM capacitacion_destinatarios
             WHERE capacitacion_id = $1 AND COALESCE(estado, 'pendiente') <> 'completada'`,
            [capIdNum]
          );
          for (const d of body.destinatarios) {
            await client.query(
              `INSERT INTO capacitacion_destinatarios
                (capacitacion_id, empleado_id,
                 empleado_nombre, empleado_cargo, etiqueta)
               VALUES ($1, $2, $3, $4, $5)
               ON CONFLICT (capacitacion_id, empleado_id)
               DO NOTHING`,
              [capIdNum, String(d.empleadoId), d.empleadoNombre, d.empleadoCargo, d.etiqueta]
            );
          }
        }

        await client.query("COMMIT");
        return res.status(200).json({
          ok: true,
          capacitacion: result.rows[0],
        });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    // ELIMINAR CAPACITACIÓN (BAJA LÓGICA)
    if (req.method === "DELETE") {
      const id = req.query?.id || req.body?.capacitacionId || req.body?.id;
      if (!id || !esIdValido(id)) {
        return res.status(400).json({
          error: "Falta el ID de la capacitación o no es válido",
        });
      }
      const capIdNum = Number(id);
      await pool.query(
        `UPDATE capacitaciones
         SET estado = 'eliminada',
             actualizado_en = NOW()
         WHERE id = $1`,
        [capIdNum]
      );
      return res.status(200).json({
        ok: true,
        deletedId: capIdNum,
      });
    }

    return res.status(405).json({
      error: "Método no permitido",
    });
  } catch (error) {
    console.error("Error en /api/capacitaciones:", error);
    return res.status(500).json({
      error: "Error interno del servidor",
      detail: error.message,
    });
  }
}
