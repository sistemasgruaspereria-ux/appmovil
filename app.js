
// ==========================================
// CONFIGURACIÓN, ROLES Y LEGISLACIÓN COLOMBIA
// ==========================================
const DIVISOR_MENSUAL = 210; // Divisor legal Colombia (42 horas semanales)
const SALARIO_BASE_DEFAULT = 1753000;
const FESTIVOS_COLOMBIA = new Set([
  // --- LO QUE RESTA DE 2026 ---
  "2026-12-08", "2026-12-25",
  // --- AÑO 2027 ---
  "2027-01-01", "2027-01-11", "2027-03-22", "2027-03-25", "2027-03-26",
  "2027-05-01", "2027-05-10", "2027-05-31", "2027-06-07", "2027-07-05",
  "2027-07-12", "2027-07-20", "2027-08-07", "2027-08-16", "2027-10-18",
  "2027-11-01", "2027-11-15", "2027-12-08", "2027-12-25",
  // --- AÑO 2028 ---
  "2028-01-01", "2028-01-10", "2028-03-20", "2028-04-13", "2028-04-14",
  "2028-05-01", "2028-05-29", "2028-06-19", "2028-06-26", "2028-07-03",
  "2028-07-10", "2028-07-20", "2028-08-07", "2028-08-21", "2028-10-16",
  "2028-11-06", "2028-11-13", "2028-12-08", "2028-12-25",
  // --- AÑO 2029 ---
  "2029-01-01", "2029-01-08", "2029-03-19", "2029-03-29", "2029-03-30",
  "2029-05-01", "2029-05-14", "2029-06-04", "2029-06-11", "2029-07-02",
  "2029-07-09", "2029-07-20", "2029-08-07", "2029-08-20", "2029-10-15",
  "2029-11-05", "2029-11-12", "2029-12-08", "2029-12-25"
]);
// URL de Google Apps Script para subir evidencias fotográficas a Google Drive
const GOOGLE_DRIVE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxB3dWKSBCKLzWoS9se7b3ay4DVJhtIN7ZxtogGD5L34SqXuEculHUOayDcDBY2SGY_/exec";
// Usuarios y roles base
let defaultUsers = [
  {
    phone: "3217293985",
    pin: "1834",
    name: "Carolina Valencia Motato",
    role: "admin",
    cargo: "Administradora",
    salary: 0
  },
  {
    phone: "3000000000",
    pin: "2034",
    name: "Liliana Guzmán",
    role: "contabilidad",
    cargo: "Contabilidad",
    salary: 0
  },
  {
    phone: "3218468761",
    pin: "1118",
    name: "Danilo",
    role: "redes",
    cargo: "Redes",
    salary: 0
  },
  {
    phone: "3102351020",
    pin: "1020",
    name: "Angela Caicedo",
    role: "capacitaciones",
    cargo: "Gestora de Capacitaciones",
    salary: 0
  },
  {
    phone: "3100000000",
    pin: "1232",
    name: "Coordinación Proyectos",
    role: "proyectos",
    cargo: "Proyectos",
    salary: 0
  },
  {
    phone: "3201020801",
    pin: "1034",
    name: "Didier Roberto",
    role: "operario_horas",
    cargo: "Operarios",
    salary: 1753000
  },
  {
    phone: "3005051958",
    pin: "1934",
    name: "Didier Roberto Orejuela Henao",
    role: "operario_horas",
    cargo: "Operarios",
    salary: 1753000
  },
  {
    phone: "3233928131",
    pin: "1782",
    name: "Lina Sofia Tobar Erazo",
    role: "operario_horas",
    cargo: "Operarios",
    salary: 1845000
  },
  {
    phone: "3117659089",
    pin: "3819",
    name: "Natalia Correa Rodriguez",
    role: "operario_horas",
    cargo: "Operarios",
    salary: 1845000
  },
  {"phone":"3148086910","pin":"2808","name":"Marlon Aguirre Franco","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3148875619","pin":"2220","name":"Antonio Alvarado Cordero","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3122686744","pin":"1133","name":"Edixon Giovanni Alvarado Villada","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3214821382","pin":"3780","name":"Juan Sebastian Alvarez Rios","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3147578922","pin":"9193","name":"Cristhian Andres Angel Hurtado","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3145749402","pin":"4661","name":"Juan Jose Arango Gallego","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3206293597","pin":"6925","name":"Luis Eduardo Arcila Toro","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3209363345","pin":"9042","name":"Jhonathan Arredondo Ossa","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3009721309","pin":"3726","name":"Natalia Bohorquez Jaramillo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3213676599","pin":"8604","name":"Jhon Edwin Botero Rodas","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3167424056","pin":"2551","name":"Angela Maria Caicedo Mora","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3207488637","pin":"0286","name":"Arley Cano Vergara","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3102369528","pin":"8767","name":"Hector Augusto Cardona Arboleda","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3206499919","pin":"5146","name":"Jhon Edier Castrillon Gallego","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3135693133","pin":"3475","name":"Jhon Jaider Conrrado Mosquera","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3108919530","pin":"9811","name":"Tatiana Camila Delgado Ceron","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3148405732","pin":"1616","name":"Lucas Delgado Landines","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3148875597","pin":"5232","name":"Adriana Cecilia Franco Londoño","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3136388505","pin":"0284","name":"Danilo Gaviria Lopez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3008786320","pin":"3173","name":"Liseth Andrea Giraldo Valencia","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3146105449","pin":"4781","name":"Juan Daniel Gomez Morales","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3136937512","pin":"7121","name":"Liliana Gonzalez Galvis","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3148643257","pin":"4405","name":"Uriel Gonzalez Ocampo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3218986200","pin":"1825","name":"Jorge Miguel Gonzalez Vasquez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3183831244","pin":"8819","name":"Andrea Zorany Grisales Motato","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3225216877","pin":"6247","name":"Andres Felipe Guzman Garcia","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3147661421","pin":"2178","name":"Cindy Estefany Lizcano Sanchez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3153722857","pin":"2233","name":"Diogenes Marin Franco","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3001845774","pin":"9382","name":"Camila Marin Lopez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3103505230","pin":"7589","name":"Juan Carlos Marin Nieto","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3104692288","pin":"2605","name":"Gonzalo Eduardo Marin Tobón","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3043488345","pin":"2611","name":"Jonathan Alexander Martinez Betancourt","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3116389700","pin":"4063","name":"Maria Fernanda Martinez Robayo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3105198468","pin":"5008","name":"Hernan Felipe Marulanda Castro","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3156415413","pin":"8171","name":"Andres Camilo Montes Alzate","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3209885830","pin":"1761","name":"Daniela Montoya Jimenez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3102276487","pin":"9215","name":"Yeison Alberson Morales Uribe","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3105385889","pin":"9955","name":"Wilmar Diovany Muñoz Giraldo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3219200041","pin":"5788","name":"Victor Fernando Ocampo Amaya","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3113099973","pin":"9729","name":"Giovanni Antonio Ocampo Cano","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3113639152","pin":"6070","name":"Isamara Ochoa Aguirre","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3053534019","pin":"1038","name":"Jhon Ever Orejuela Ríos","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3128358538","pin":"5433","name":"Andres Felipe Ospina Zapata","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3127515569","pin":"5936","name":"Olga Milena Parra Raigosa","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3115653390","pin":"7929","name":"Milton Andres Perez Neva","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3206311945","pin":"1968","name":"Willer Alexis Quintero Hurtado","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3114323011","pin":"0032","name":"Hector Alexander Quiroz Mosquera","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3137374691","pin":"6176","name":"Jair Antonio Ramirez Garcia","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3128365623","pin":"0190","name":"Deisi Yuliet Ramirez Diaz","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3116390226","pin":"2788","name":"Juan Esteban Ramirez Ospina","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3144805107","pin":"7215","name":"Laura Sofia Rendon Hernandez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3183211212","pin":"8923","name":"Carlos Alberto Restrepo Cruz","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3145299065","pin":"9173","name":"Javier De Jesus Restrepo Ladino","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3235737853","pin":"9101","name":"Jhon Fredy Rios Bedoya","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3215036881","pin":"1788","name":"Maria Elena Rios Soto","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3027507045","pin":"0160","name":"Santiago Rivera Marin","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3215617856","pin":"2507","name":"Cristian Camilo Rodas Grajales","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3224032093","pin":"1406","name":"Daniel Antonio Rodas Jaramillo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3107630014","pin":"2922","name":"Duban Alberto Rodriguez Castañeda","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3157514873","pin":"2707","name":"Valentina Sepulveda Gutierrez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3228241425","pin":"2796","name":"Wilfer Alberto Sepulveda Restrepo","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3246814716","pin":"7786","name":"Carlos Andres Taborda Villegas","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3147861372","pin":"0841","name":"Luis Fernando Tangarife Moncada","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3156642481","pin":"1749","name":"Brandon Estiven Tapasco Piñeros","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3045462478","pin":"6028","name":"Andres Mauricio Torres Suarez","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3026264144","pin":"2432","name":"Raimundo Alfonso Torrez Peñaranda","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3138098395","pin":"9100","name":"Maico Andrey Trejos Chaves","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3242457654","pin":"6241","name":"Jonathan Steven Trujillo Taborda","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3234618830","pin":"5148","name":"Carolina Valencia Motato","role":"operario_horas","cargo":"Operarios","salary":1753000},
  {"phone":"3137873812","pin":"1863","name":"Efrain Valencia Vinazco","role":"operario_horas","cargo":"Operarios","salary":1753000}
];
let defaultOperadores = [
  "Cristian Camilo Rodas Grajales", "Daniel Antonio Rodas Jaramillo", "Diógenes Marín Franco",
  "Duban Alberto Rodriguez Castañeda", "Edixon Giovanni Alvarado Villada", "Giovanni Antonio Ocampo Cano",
  "Héctor Alexander Quiroz Mosquera", "Héctor Augusto Cardona Arboleda", "Jhon Edwin Botero Rodas",
  "Jair Antonio Ramirez García", "Javier de Jesús Restrepo Ladino", "Jhon Edier Castrillon Gallego",
  "Jhon Ever Orejuela Ríos", "Jhonathan Arredondo Ossa", "Jonathan Alexander Martínez Betancourt",
  "Jorge Miguel Gonzáles Vásquez", "Juan José Arango Gallego", "Luis Fernando Tangarife Moncada",
  "Maico Andrey Trejos Chaves", "Milton Andrés Pérez Neva", "Santiago Rivera Marin",
  "Uriel González Ocampo", "Víctor Fernando Ocampo Amaya", "Wilfer Alberto Sepulveda Restrepo",
  "Willer Alexis Quintero Hurtado", "Wilmar Diovany Muñoz Giraldo", "Yeison Alberson Morales Uribe"
];
let defaultAparejadores = [
  "Andrés Camilo Montes Alzate", "Andrés Felipe Gonzalez Ruiz", "Andrés Felipe Ospina Zapata",
  "Arley Cano Vergara", "Brandon Estiven Tapasco Piñeros", "Didier Roberto Orejuela Henao",
  "Duban Alberto Rodriguez Castañeda", "Jhon Fredy Rios Bedoya", "Jhon Jaider Conrrado Mosquera",
  "Jhonathan Arredondo Ossa", "Jonathan Steven Trujillo Taborda", "Juan Daniel Gómez Morales",
  "Juan José Arango Gallego", "Luis Fernando Tangarife Moncada"
];
let defaultVehiculos = [
  { categoria: "Grúa", etiqueta: "#29 TADANO 70 TON", modelo: "TADANO/TADANO 70 TON", combustible: "Eléctrico" },
  { categoria: "Alquiladas", etiqueta: "ALQUILADAS #45", modelo: "Foton/4612 Aumark", combustible: "Gasolina" },
  { categoria: "Grúa", etiqueta: "CAMIÓN GRÚA # 23", modelo: "INTERNATIONAL/4700 4*2 / NATIONAL CRANE", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "CAMIÓN GRÚA # 24", modelo: "HINO 500 2626/FM8JRTA / BRAZO SERIE EX0416 MODELO TM20110", combustible: "Diésel" },
  { categoria: "Extensión de apoyo", etiqueta: "CANASTILLA", modelo: "Canastilla", combustible: "Diésel" },
  { categoria: "Camioneta", etiqueta: "DFSK K01 CHASIS", modelo: "DFSK/K01 Chasis", combustible: "Gasolina" },
  { categoria: "Extensión de apoyo", etiqueta: "DOLLY # 46", modelo: "N/A/DOLLY", combustible: "Diésel" },
  { categoria: "Equipo Hidraulico", etiqueta: "EQUIPO HIDRAULICO # 5", modelo: "Acura/Equipo Hidraulico # 5", combustible: "Eléctrico" },
  { categoria: "Camioneta", etiqueta: "FOTON 4612 AUMARK", modelo: "Foton/4612 Aumark", combustible: "Gasolina" },
  { categoria: "Grúa", etiqueta: "GRÚA # 17", modelo: "XCMG/GRUA XCMG/MODELO XCA250SA", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA # 18", modelo: "LINK-BELT/HC 138- SERIE 19TGK20020", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 19", modelo: "Volkswagen/CAMION VW23-230 / BRAZO SERIE EX0416 MODELO TM20110", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 2 ACURA", modelo: "Acura/#2", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA # 2 TEREX", modelo: "TEREX/TEREX #02", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA # 20", modelo: "LOCATELLI/GRIL 827/267", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 22", modelo: "XCMG/MODELO XZJ5327JQZ30K/SERIE LXGCPA32X8A000706", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 27", modelo: "XCMG/MODELO XZJ5410JQZ50K/SERIE LXGCPA438KA010388", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 30", modelo: "Mitsubishi/FUSO", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA # 32", modelo: "Foton/Camión Grúa Foton", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA # 4", modelo: "Freightliner/PK19000", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 43", modelo: "XCMG/MODELO XZJ5414JQZ60K/SERIE LXGCPA419AA002815", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 47", modelo: "XCMG/MODELO XZJ5550JOZ130K / SERIE LXCDPA5567A008053", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 48", modelo: "PYH OMEGA/M:OMEGA/48829", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "GRÚA # 55", modelo: "PYH OMEGA/HSHMC-25/55218", combustible: "Diésel" },
  { categoria: "Grúa", etiqueta: "Grúa #44", modelo: "kato/Grúa kato", combustible: "Eléctrico" },
  { categoria: "Grúa", etiqueta: "GRÚA GROVE # 70", modelo: "GROVE/GROVE #70", combustible: "Eléctrico" },
  { categoria: "LanzaVigas", etiqueta: "LANZA-VIGAS # 25", modelo: "Alfa/Lanzavigas # 25", combustible: "Eléctrico" },
  { categoria: "Extensión de apoyo", etiqueta: "MANLIFT 16 MT", modelo: "Acura/Alfa/Manlift de 16 mt", combustible: "Eléctrico" },
  { categoria: "Extensión de apoyo", etiqueta: "MANLIFT DE 28", modelo: "Alfa/Manlift de 28 mt", combustible: "Eléctrico" },
  { categoria: "Extensión de apoyo", etiqueta: "MANLIFT DE 30 MT", modelo: "Alfa/Manlift de 30mt", combustible: "Eléctrico" },
  { categoria: "Minimula", etiqueta: "MINIMULA # 72", modelo: "Audi/Minimula# 72", combustible: "Eléctrico" },
  { categoria: "Montacarga", etiqueta: "MONTACAGRA # 54", modelo: "HELI/Montacarga CPQYD30", combustible: "Totalmente híbrido" },
  { categoria: "Montacarga", etiqueta: "MONTACARGA # 21", modelo: "Acura/MONTACARGA 12 TONELADAS", combustible: "Eléctrico" },
  { categoria: "Camioneta", etiqueta: "RENAULT KANGOO", modelo: "Renault/KANGOO", combustible: "Gasolina" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 10", modelo: "Foton/Tractocamión SUMSN 2544 6x2", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 11", modelo: "Freightliner/Columbia", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 12", modelo: "Freightliner/Columbia", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 13", modelo: "INTERNATIONAL/4700 4*2 / NATIONAL CRANE", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 14", modelo: "Foton/Tractocamión SUMSN 2544 6x2", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 15", modelo: "Kenworth/T800", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 28", modelo: "Volkswagen/VW 17-280", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 7", modelo: "Foton/Tractocamión AUMAN EST 6x4", combustible: "Diésel" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN # 8", modelo: "Foton/4612 Aumark", combustible: "Gasolina" },
  { categoria: "Tractocamión", etiqueta: "TRACTOCAMIÓN #9", modelo: "Foton/Tractocamión AUMAN EST 6x4", combustible: "Diésel" }
];
// Variables globales de estado
let totalDaysCreated = 0;
let currentActiveTaskId = null;
let currentDaysData = [];
let fotosDiaTemporal = [];
let fotoInicioStamped = "";
let fotoFinStamped = "";
let fotosNovedadesStamped = [];
let ultimoReporteFilasConta = [];
let ultimoReporteTipoConta = "horarios";
let ultimaJornadaAbiertaId = null;
let cierreJornadaEnProceso = false;
const colaSyncJornadas = new Map();
let tabRedesActiva = "pendientes";
// ==========================================
// SUBIDA DIRECTA DE FOTOS A GOOGLE DRIVE
// ==========================================
function esUrlImagenValida(valor) {
  if (!valor || typeof valor !== "string") return false;
  const v = valor.trim();
  return v.startsWith("data:image/") ||
         v.startsWith("http://") ||
         v.startsWith("https://");
}
function esUrlRemotaDrive(valor) {
  if (!valor || typeof valor !== "string") return false;
  const v = valor.trim();
  return v.startsWith("http://") || v.startsWith("https://");
}
function extraerDriveFileId(url) {
  if (!url || typeof url !== "string") return "";
  const limpio = url.trim();
  const matchFileD = limpio.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchFileD && matchFileD[1]) return matchFileD[1];
  const matchIdParam = limpio.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchIdParam && matchIdParam[1]) return matchIdParam[1];
  const matchLh3 = limpio.match(/googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (matchLh3 && matchLh3[1]) return matchLh3[1];
  return "";
}
function obtenerUrlPreviewDrive(url) {
  const driveId = extraerDriveFileId(url);
  if (driveId) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }
  return "";
}
function normalizarUrlMedia(url) {
  if (!url || typeof url !== "string") return "";
  const limpio = url.trim();
  if (limpio.startsWith("data:")) return limpio;
  const driveId = extraerDriveFileId(limpio);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}`;
  }
  return limpio;
}
// ==========================================
// SUBIDA DE IMAGENES Y VIDEOS A GOOGLE DRIVE
// ==========================================
async function subirArchivoADrive(archivoBase64, nombreArchivo, mimeTypeOpcional) {
  if (!archivoBase64 || typeof archivoBase64 !== "string") {
    return null;
  }
  if (archivoBase64.startsWith("http://") || archivoBase64.startsWith("https://")) {
    return normalizarUrlMedia(archivoBase64);
  }
  if (!navigator.onLine) {
    console.warn("No hay conexión para subir el archivo a Google Drive.");
    return null;
  }
  const coincidencia = archivoBase64.match(/^data:([^;,]+);base64,/);
  const mimeType = coincidencia?.[1] || mimeTypeOpcional || "image/jpeg";
  const tiposPermitidos = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
    "video/mp4",
    "video/webm",
    "video/quicktime"
  ];
  if (!tiposPermitidos.includes(mimeType.toLowerCase())) {
    console.warn("Tipo de archivo no permitido:", mimeType);
    return null;
  }
  if (!archivoBase64.startsWith("data:")) {
    console.warn("El archivo no tiene formato Data URL.");
    return null;
  }
  try {
    const respuesta = await fetch(GOOGLE_DRIVE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        base64: archivoBase64,
        fileName: nombreArchivo || `Archivo_Ayax_${Date.now()}.jpg`,
        mimeType: mimeType
      })
    });
    if (!respuesta.ok) {
      console.warn("Error HTTP al subir a Google Drive:", respuesta.status);
      return null;
    }
    const textoResp = await respuesta.text();
    let data = null;
    try {
      data = JSON.parse(textoResp);
    } catch {
      console.warn("Respuesta no JSON de Google Drive:", textoResp);
      return null;
    }
    const urlDetectada =
      data?.url ||
      data?.fileUrl ||
      data?.link ||
      data?.data?.url ||
      (data?.id ? `https://drive.google.com/file/d/${data.id}/view` : "");
    if ((data?.status === "success" || data?.ok === true || urlDetectada) && urlDetectada) {
      return normalizarUrlMedia(urlDetectada);
    }
    console.warn("Respuesta sin URL válida de Google Drive:", data);
    return null;
  } catch (error) {
    console.error("Error al subir archivo a Google Drive:", error);
    return null;
  }
}
// Mantener compatibilidad con las jornadas actuales
async function subirImagenADrive(imagenBase64, nombreArchivo) {
  if (typeof imagenBase64 !== "string" || !imagenBase64.startsWith("data:image/")) {
    return null;
  }
  return await subirArchivoADrive(imagenBase64, nombreArchivo, "image/jpeg");
}
async function resolverFotosJornadaParaDrive(jornada) {
  const copia = { ...jornada };
  const slugEmpleado = String(copia.empleadoNombre || copia.empleadoId || "Operario")
    .replace(/[^a-zA-Z0-9_-]/g, "_");
  const fechaTag = copia.fecha || obtenerFechaLocalYYYYMMDD();
  if (copia.fotoInicio && copia.fotoInicio.startsWith("data:image")) {
    const urlInicio = await subirImagenADrive(
      copia.fotoInicio,
      `Inicio_${slugEmpleado}_${fechaTag}_${copia.id}.jpg`
    );
    if (urlInicio) copia.fotoInicio = urlInicio;
  }
  if (copia.fotoFin && copia.fotoFin.startsWith("data:image")) {
    const urlFin = await subirImagenADrive(
      copia.fotoFin,
      `Cierre_${slugEmpleado}_${fechaTag}_${copia.id}.jpg`
    );
    if (urlFin) copia.fotoFin = urlFin;
  }
  if (Array.isArray(copia.fotosNovedades) && copia.fotosNovedades.length > 0) {
    const nuevasNov = [];
    for (let i = 0; i < copia.fotosNovedades.length; i++) {
      const item = copia.fotosNovedades[i];
      if (typeof item === "string" && item.startsWith("data:image")) {
        const urlNov = await subirImagenADrive(
          item,
          `Novedad_${slugEmpleado}_${fechaTag}_${copia.id}_${i + 1}.jpg`
        );
        nuevasNov.push(urlNov || item);
      } else {
        nuevasNov.push(item);
      }
    }
    copia.fotosNovedades = nuevasNov;
  }
  return copia;
}
function prepararPayloadLigeroParaNeon(jornada) {
  const fotoInicioNeon =
    jornada.fotoInicio && esUrlRemotaDrive(jornada.fotoInicio)
      ? normalizarUrlMedia(jornada.fotoInicio)
      : null;
  const fotoFinNeon =
    jornada.fotoFin && esUrlRemotaDrive(jornada.fotoFin)
      ? normalizarUrlMedia(jornada.fotoFin)
      : null;
  const novedadesNeon = Array.isArray(jornada.fotosNovedades)
    ? jornada.fotosNovedades
        .filter((f) => typeof f === "string" && esUrlRemotaDrive(f))
        .map(normalizarUrlMedia)
    : [];
  return {
    ...jornada,
    fotoInicio: fotoInicioNeon,
    fotoFin: fotoFinNeon,
    fotosNovedades: novedadesNeon
  };
}
// ==========================================
// PERSISTENCIA Y CATÁLOGOS
// ==========================================
function getDBUsers() {
  let local = [];
  try {
    const guardados = JSON.parse(localStorage.getItem("ayax_users_db") || "[]");
    local = Array.isArray(guardados) ? guardados : [];
  } catch (error) {
    console.warn("No fue posible leer los usuarios locales; se conservarán los usuarios base.", error);
  }

  // Incorporar usuarios nuevos de la versión de la aplicación sin borrar,
  // reemplazar ni modificar los usuarios/roles que ya existan en el dispositivo.
  const usuarios = local.length ? [...local] : [];
  const telefonosExistentes = new Set(usuarios.map((u) => String(u.phone || "").trim()));
  defaultUsers.forEach((usuarioBase) => {
    const telefono = String(usuarioBase.phone || "").trim();
    if (telefono && !telefonosExistentes.has(telefono)) {
      usuarios.push({ ...usuarioBase });
      telefonosExistentes.add(telefono);
    }
  });

  const usuariosActualizados = usuarios.map((u) => ({
    ...u,
    cargo:
      u.cargo ||
      (["operario", "operario_horas"].includes(String(u.role || "").toLowerCase())
        ? "Operarios"
        : "Administrativo")
  }));
  localStorage.setItem("ayax_users_db", JSON.stringify(usuariosActualizados));
  return usuariosActualizados;
}
function saveDBUsers(users) {
  localStorage.setItem("ayax_users_db", JSON.stringify(users));
}
function getDBOperadores() {
  const local = JSON.parse(localStorage.getItem("ayax_operadores_db"));
  if (!local || !local.length) {
    localStorage.setItem("ayax_operadores_db", JSON.stringify(defaultOperadores));
    return [...defaultOperadores];
  }
  return local;
}
function getDBAparejadores() {
  const local = JSON.parse(localStorage.getItem("ayax_aparejadores_db"));
  if (!local || !local.length) {
    localStorage.setItem("ayax_aparejadores_db", JSON.stringify(defaultAparejadores));
    return [...defaultAparejadores];
  }
  return local;
}
function getDBVehiculos() {
  const local = JSON.parse(localStorage.getItem("ayax_vehiculos_db"));
  if (!local || !local.length) {
    localStorage.setItem("ayax_vehiculos_db", JSON.stringify(defaultVehiculos));
    return [...defaultVehiculos];
  }
  return local;
}
function getNextConsecutivoGP() {
  const seq = parseInt(localStorage.getItem("ayax_consecutivo_gp") || "1", 10);
  const code = "GP " + String(seq).padStart(4, "0");
  return { code, seq };
}
function incrementConsecutivoGP() {
  const seq = parseInt(localStorage.getItem("ayax_consecutivo_gp") || "1", 10);
  localStorage.setItem("ayax_consecutivo_gp", String(seq + 1));
}
// ==========================================
// CONTROL DE CONECTIVIDAD Y COLA OFFLINE
// ==========================================
window.addEventListener("online", () => {
  sincronizarJornadasConNube();
});
window.addEventListener("offline", () => {
  console.warn("Sin conexión a internet: los registros se guardan localmente.");
});
function obtenerPendientesSyncIds() {
  try {
    const raw = JSON.parse(localStorage.getItem("ayax_pending_jornadas_ids") || "[]");
    return Array.isArray(raw) ? raw.map(String) : [];
  } catch {
    return [];
  }
}
function guardarPendientesSyncIds(ids) {
  const unicos = Array.from(new Set((ids || []).map(String)));
  localStorage.setItem("ayax_pending_jornadas_ids", JSON.stringify(unicos));
}
function marcarJornadaPendienteSync(id) {
  if (!id) return;
  const ids = obtenerPendientesSyncIds();
  if (!ids.includes(String(id))) {
    ids.push(String(id));
    guardarPendientesSyncIds(ids);
  }
}
function desmarcarJornadaPendienteSync(id) {
  if (!id) return;
  const ids = obtenerPendientesSyncIds().filter((item) => String(item) !== String(id));
  guardarPendientesSyncIds(ids);
}
// ==========================================
// AUTENTICACIÓN, SESIÓN Y CONTROL POR ROL
// ==========================================
function normalizarTexto(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function esUsuarioOperarioHoras(usuario) {
  if (!usuario) return false;
  return normalizarTexto(usuario.role) === "operario_horas";
}
function loginUser(phone, pin) {
  const cleanPhone = String(phone || "").trim();
  const cleanPin = String(pin || "").trim();
  const operador = getDBUsers().find(
    (op) => String(op.phone).trim() === cleanPhone && String(op.pin).trim() === cleanPin
  );
  if (!operador) {
    alert("Teléfono o PIN incorrecto. Por favor verifique.");
    return null;
  }
  localStorage.setItem("usuario_activo", JSON.stringify(operador));
  const loginScreen = document.getElementById("loginScreen");
  const appContainer = document.getElementById("app");
  const userBadgeSpan = document.querySelector("#userBadge span");
  if (userBadgeSpan) userBadgeSpan.textContent = operador.name;
  if (loginScreen) loginScreen.classList.add("hidden");
  if (appContainer) appContainer.classList.remove("hidden");
  configurarVistaPorRol(operador);
  return operador;
}
function logoutUser() {
  localStorage.removeItem("usuario_activo");
  localStorage.removeItem("token_sesion");
  totalDaysCreated = 0;
  currentActiveTaskId = null;
  currentDaysData = [];
  fotosDiaTemporal = [];
  fotoInicioStamped = "";
  fotoFinStamped = "";
  fotosNovedadesStamped = [];
  ultimaJornadaAbiertaId = null;
  const loginPhone = document.getElementById("loginPhone");
  const loginPin = document.getElementById("loginPin");
  const dropdown = document.getElementById("userDropdownMenu");
  const appContainer = document.getElementById("app");
  const loginScreen = document.getElementById("loginScreen");
  if (loginPhone) loginPhone.value = "";
  if (loginPin) loginPin.value = "";
  if (dropdown) dropdown.classList.add("hidden");
  if (appContainer) appContainer.classList.add("hidden");
  if (loginScreen) loginScreen.classList.remove("hidden");
}
function setVisibilidadTab(tabKey, visible) {
  const cap = tabKey.charAt(0).toUpperCase() + tabKey.slice(1);
  const btn = document.getElementById(`btnTab${cap}`);
  const sec = document.getElementById(`sec${cap}`);
  if (btn) {
    btn.classList.toggle("hidden", !visible);
    btn.style.display = visible ? "" : "none";
  }
  if (sec && !visible) {
    sec.classList.add("hidden");
    sec.classList.remove("active");
  }
}
function configurarVistaPorRol(usuario) {
  if (!usuario) return;
  const rol = normalizarTexto(usuario.role);
  const esHoras = rol === "operario_horas";
  const esProyectos = rol === "proyectos";
  const esRedes = rol === "redes";
  const esConta = rol === "contabilidad";
  const esCapacitaciones = rol === "capacitaciones";
  const esAdmin = rol === "admin" || rol === "administrador";
  const navTabs = document.getElementById("mainNavTabs");
  if (navTabs) {
    navTabs.classList.toggle("hidden", esProyectos);
    navTabs.style.display = esProyectos ? "none" : "";
  }
  setVisibilidadTab("proyectos", esProyectos || esAdmin);
  setVisibilidadTab("admin", esAdmin);
  setVisibilidadTab("horas", esHoras || esAdmin);
  setVisibilidadTab("diasRegistrados", esHoras || esAdmin);
  setVisibilidadTab("historial", esHoras || esAdmin);
  setVisibilidadTab(
    "pendientes",
    !esHoras && !esProyectos && !esConta && !esRedes && !esCapacitaciones
  );
  setVisibilidadTab(
    "finalizadas",
    !esHoras && !esProyectos && !esConta && !esCapacitaciones
  );
  setVisibilidadTab("contabilidad", esConta || esAdmin);
  setVisibilidadTab("capacitaciones", true);
  if (esCapacitaciones) return switchTab("capacitaciones");
  if (esProyectos) return switchTab("proyectos");
  if (esAdmin) return switchTab("admin");
  if (esHoras) return switchTab("horas");
  if (esConta) return switchTab("contabilidad");
  if (esRedes) {
    switchTab("finalizadas");
    renderPanelRedesParaDanilo();
    return;
  }
  switchTab("pendientes");
}
// ==========================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
  verificarModoMantenimiento();
  getDBUsers();
  getDBOperadores();
  getDBAparejadores();
  getDBVehiculos();
  purgeSyncedTasks();
  if (navigator.onLine) {
    subirJornadasPendientes();
  }
  const formLogin = document.getElementById("loginForm") || document.getElementById("formLogin");
  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const phoneVal = document.getElementById("loginPhone")?.value || "";
      const pinVal = document.getElementById("loginPin")?.value || "";
      loginUser(phoneVal, pinVal);
    });
  }
  const btnLogout = document.getElementById("btn-logout");
  if (btnLogout) {
    btnLogout.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      logoutUser();
    });
  }
  window.addEventListener("click", (e) => {
    const dropdown = document.getElementById("userDropdownMenu");
    const badge = document.getElementById("userBadge");
    if (dropdown && badge && !badge.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });
  const today = new Date();
  const hoyStr = obtenerFechaLocalYYYYMMDD(today);
  const firstDay = obtenerFechaLocalYYYYMMDD(new Date(today.getFullYear(), today.getMonth(), 1));
  const lastDay = obtenerFechaLocalYYYYMMDD(new Date(today.getFullYear(), today.getMonth() + 1, 0));
  if (document.getElementById("pdfStartDate")) document.getElementById("pdfStartDate").value = firstDay;
  if (document.getElementById("pdfEndDate")) document.getElementById("pdfEndDate").value = lastDay;
  if (document.getElementById("jornada-fecha")) document.getElementById("jornada-fecha").value = hoyStr;
  if (document.getElementById("filtro-fecha-inicio-conta")) document.getElementById("filtro-fecha-inicio-conta").value = firstDay;
  if (document.getElementById("filtro-fecha-fin-conta")) document.getElementById("filtro-fecha-fin-conta").value = lastDay;
  initEventListenersHoras();
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo"));
  if (usuarioActivo) {
    const loginScreen = document.getElementById("loginScreen");
    const appContainer = document.getElementById("app");
    const userBadgeSpan = document.querySelector("#userBadge span");
    if (loginScreen) loginScreen.classList.add("hidden");
    if (appContainer) appContainer.classList.remove("hidden");
    if (userBadgeSpan) userBadgeSpan.textContent = usuarioActivo.name;
    configurarVistaPorRol(usuarioActivo);
  }
});
function toggleUserMenu() {
  const dropdown = document.getElementById("userDropdownMenu");
  if (dropdown) dropdown.classList.toggle("hidden");
}
function verificarModoMantenimiento() {
  const enMantenimiento = false;
  const pantallaMantenimiento = document.getElementById("maintenance-screen");
  const appContainer = document.getElementById("app");
  const loginScreen = document.getElementById("loginScreen");
  if (enMantenimiento && pantallaMantenimiento) {
    pantallaMantenimiento.style.display = "flex";
    if (appContainer) appContainer.classList.add("hidden");
    if (loginScreen) loginScreen.classList.add("hidden");
  } else if (pantallaMantenimiento) {
    pantallaMantenimiento.style.display = "none";
  }
}
function switchTab(tab) {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo"));
  const rol = normalizarTexto(usuarioActivo?.role);
  const esAdmin = rol === "admin" || rol === "administrador";
  const esCapacitaciones = rol === "capacitaciones";
  if (esCapacitaciones && tab !== "capacitaciones") {
    tab = "capacitaciones";
  }
  const tabsSoloHoras = ["horas", "diasRegistrados", "historial"];
  if (tabsSoloHoras.includes(tab) && !esUsuarioOperarioHoras(usuarioActivo) && !esAdmin) {
    tab = "pendientes";
  }
  const tabs = [
    "proyectos",
    "admin",
    "pendientes",
    "horas",
    "diasRegistrados",
    "historial",
    "finalizadas",
    "contabilidad",
    "capacitaciones"
  ];
  tabs.forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    const btn = document.getElementById(`btnTab${cap}`);
    const sec = document.getElementById(`sec${cap}`);
    if (btn) btn.classList.toggle("active", t === tab);
    if (sec) {
      sec.classList.toggle("hidden", t !== tab);
      sec.classList.toggle("active", t === tab);
    }
  });
  if (tab === "proyectos") renderMenuProyectos();
  if (tab === "admin") renderMenuAdmin();
  if (tab === "pendientes") renderTasks();
  if (tab === "horas") sincronizarJornadasDesdeNube(renderVistaJornada);
  if (tab === "diasRegistrados") sincronizarJornadasDesdeNube(renderListaDiasRegistrados);
  if (tab === "historial") sincronizarJornadasDesdeNube(renderCarpetasHistorial);
  if (tab === "finalizadas") filterFinalized();
  if (tab === "contabilidad") sincronizarJornadasDesdeNube(renderReporteContabilidad);
  if (tab === "capacitaciones" && typeof cargarModuloCapacitaciones === "function") {
    cargarModuloCapacitaciones();
  }
}
// ==========================================
// MÓDULO DE CAPACITACIONES
// ==========================================
let cacheCapacitacionesLista = [];
let contadorPreguntasCap = 0;
function escaparHTMLCap(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}
function renderMediaCapacitacionHTML(archivos = []) {
  if (!Array.isArray(archivos) || !archivos.length) return "";
  return archivos.map((archivo) => {
    const rawUrl = (archivo.url || archivo.src || "").trim();
    if (!rawUrl) return "";
    const esVideo = archivo.tipo === "video" || /\.(mp4|webm|mov)(\?|$)/i.test(rawUrl) || Boolean(extraerDriveFileId(rawUrl) && archivo.tipo === "video");
    if (esVideo) {
      const previewUrl = obtenerUrlPreviewDrive(rawUrl);
      const driveId = extraerDriveFileId(rawUrl);
      const viewUrl = driveId ? `https://drive.google.com/file/d/${driveId}/view` : rawUrl;
      if (rawUrl.startsWith("data:video/")) {
        return `
          <div class="card" style="margin-bottom:12px;">
            <p style="font-size:0.82rem; font-weight:600; color:#040B5D; margin-bottom:6px;">🎬 ${escaparHTMLCap(archivo.nombre || "Video de apoyo")}</p>
            <video controls playsinline preload="metadata" src="${escaparHTMLCap(rawUrl)}" style="max-width:100%; width:100%; border-radius:8px; background:#000;"></video>
          </div>
        `;
      }
      if (previewUrl) {
        return `
          <div class="card" style="margin-bottom:12px;">
            <p style="font-size:0.82rem; font-weight:600; color:#040B5D; margin-bottom:6px;">🎬 ${escaparHTMLCap(archivo.nombre || "Video de apoyo")}</p>
            <div style="position:relative; width:100%; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:8px; background:#000;">
              <iframe
                src="${escaparHTMLCap(previewUrl)}"
                style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;"
                allow="autoplay; encrypted-media; fullscreen"
                allowfullscreen
              ></iframe>
            </div>
            <div style="margin-top:8px;">
              <a href="${escaparHTMLCap(viewUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem; color:#0369a1; font-weight:600;">
                ↗ Abrir video en Google Drive
              </a>
            </div>
          </div>
        `;
      }
    }
    const urlImagen = normalizarUrlMedia(rawUrl);
    return `
      <div class="card" style="margin-bottom:12px; text-align:center;">
        <img
          src="${escaparHTMLCap(urlImagen)}"
          alt="${escaparHTMLCap(archivo.nombre || "Imagen de apoyo")}"
          loading="lazy"
          onclick="abrirVisorFoto('${escaparHTMLCap(archivo.nombre || "Evidencia Capacitación")}', this.src)"
          style="max-width:100%; width:100%; max-height:360px; object-fit:contain; border-radius:8px; cursor:zoom-in; background:#f8fafc;"
        >
        <p class="muted" style="font-size:0.75rem; margin-top:6px;">${escaparHTMLCap(archivo.nombre || "Imagen de apoyo")} · Toca para ampliar</p>
      </div>
    `;
  }).join("");
}
function renderVistaPreviaEmpleadoHTML(capacitacion, preguntas = [], archivos = []) {
  const mediaHtml = renderMediaCapacitacionHTML(archivos);
  const preguntasHtml = (preguntas || []).map((p, idx) => {
    const opciones = Array.isArray(p.opciones) ? p.opciones : [];
    return `
      <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px; margin-bottom:12px;">
        <p style="margin:0 0 8px 0;"><strong>${idx + 1}. ${escaparHTMLCap(p.pregunta || "")}</strong></p>
        ${opciones.map((op) => `
          <label style="display:flex; align-items:center; gap:8px; margin:6px 0; font-size:0.88rem; color:#334155;">
            <input type="radio" disabled style="width:16px; height:16px; margin:0;">
            <span>${escaparHTMLCap(op.opcion || op.texto || "")}</span>
          </label>
        `).join("")}
      </div>
    `;
  }).join("");
  return `
    <div class="card" style="border:2px solid #040B5D; background:#fff;">
      <div style="background:#eff6ff; color:#040B5D; padding:8px 12px; border-radius:6px; font-size:0.8rem; font-weight:700; margin-bottom:12px;">
        👁️ Vista previa de cómo lo verá el empleado (${escaparHTMLCap(capacitacion.audiencia || "destinatarios")})
      </div>
      <h3>🎓 ${escaparHTMLCap(capacitacion.titulo || "Sin título")}</h3>
      <p>${escaparHTMLCap(capacitacion.descripcion || "")}</p>
      <p style="font-size:0.82rem; color:#475569;"><strong>Fecha de evaluación:</strong> ${escaparHTMLCap(capacitacion.fecha_evaluacion || capacitacion.fechaEvaluacion || "Por definir")}</p>
      ${capacitacion.contenido ? `<div style="background:#fdfbf7; border:1px solid #DDC9B8; padding:12px; border-radius:8px; white-space:pre-line; margin:12px 0;">${escaparHTMLCap(capacitacion.contenido)}</div>` : ""}
      ${mediaHtml}
      ${preguntasHtml ? `<h4 style="color:#040B5D; margin-top:14px;">📝 Evaluación</h4>${preguntasHtml}` : ""}
    </div>
  `;
}
function mostrarVistaPreviaDesdeFormulario() {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  const titulo = document.getElementById("cap-titulo")?.value.trim() || "Nueva Capacitación";
  const descripcion = document.getElementById("cap-descripcion")?.value.trim() || "";
  const contenido = document.getElementById("cap-contenido")?.value.trim() || "";
  const audiencia = document.getElementById("cap-audiencia")?.value || "todos";
  const fechaEvaluacion = document.getElementById("cap-fecha")?.value || "";
  const preguntas = [];
  document.querySelectorAll("#cap-preguntas [data-pregunta]").forEach((el) => {
    const preguntaTxt = el.querySelector(".pregunta-texto")?.value.trim() || "";
    const opciones = [];
    el.querySelectorAll(".opciones-pregunta > div").forEach((opEl) => {
      const texto = opEl.querySelector(".opcion-texto")?.value.trim() || "";
      if (texto) opciones.push({ opcion: texto });
    });
    if (preguntaTxt || opciones.length) {
      preguntas.push({ pregunta: preguntaTxt, opciones });
    }
  });
  const archivosActuales = Array.isArray(window._capArchivosEditando) ? [...window._capArchivosEditando] : [];
  const inputFiles = Array.from(document.getElementById("cap-archivos")?.files || []);
  const renderizar = (archivosFinales) => {
    let previewBox = document.getElementById("cap-vista-previa-box");
    if (!previewBox) {
      previewBox = document.createElement("div");
      previewBox.id = "cap-vista-previa-box";
      previewBox.style.marginTop = "16px";
      const formCont = document.getElementById("formulario-capacitacion");
      if (formCont) formCont.appendChild(previewBox);
    }
    previewBox.innerHTML = `
      ${renderVistaPreviaEmpleadoHTML({ titulo, descripcion, contenido, audiencia, fechaEvaluacion }, preguntas, archivosFinales)}
      <button type="button" class="btn-secondary" onclick="document.getElementById('cap-vista-previa-box')?.remove()">Cerrar vista previa</button>
    `;
    previewBox.scrollIntoView({ behavior: "smooth" });
  };
  if (!inputFiles.length) {
    renderizar(archivosActuales);
    return;
  }
  Promise.all(inputFiles.map((archivo) => new Promise((resolve) => {
    const lector = new FileReader();
    lector.onload = () => resolve({
      tipo: archivo.type.startsWith("image/") ? "imagen" : "video",
      url: lector.result,
      nombre: archivo.name
    });
    lector.onerror = () => resolve(null);
    lector.readAsDataURL(archivo);
  }))).then((leidos) => {
    const validos = leidos.filter(Boolean);
    renderizar([...archivosActuales, ...validos]);
  });
}
async function verVistaPreviaCapacitacionGuardada(capacitacionId) {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  root.innerHTML = `<div class="card"><p>Cargando vista previa...</p></div>`;
  try {
    const resp = await fetch(`/api/capacitaciones?id=${encodeURIComponent(capacitacionId)}`);
    const datos = resp.ok ? await resp.json() : null;
    const capCache = cacheCapacitacionesLista.find((c) => String(c.id) === String(capacitacionId)) || {};
    const cap = datos?.capacitacion || capCache;
    const preguntas = datos?.preguntas || cap.preguntas || [];
    const archivos = datos?.archivos || cap.archivos || [];
    root.innerHTML = `
      ${renderVistaPreviaEmpleadoHTML(cap, preguntas, archivos)}
      <button type="button" class="btn-primary" onclick="cargarModuloCapacitaciones()">Volver a capacitaciones</button>
    `;
  } catch (err) {
    console.error("Error en vista previa:", err);
    await cargarModuloCapacitaciones();
  }
}
async function cargarModuloCapacitaciones() {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  const usuario = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  if (!usuario) {
    root.textContent = "Debes iniciar sesión para ver las capacitaciones.";
    return;
  }
  const rol = normalizarTexto(usuario.role);
  const esGestor = rol === "capacitaciones";
  const esAdmin = rol === "admin" || rol === "administrador";
  const puedeGestionar = esGestor || esAdmin;
  root.innerHTML = `
    <div class="card">
      <h2>🎓 Capacitaciones AYAX</h2>
      <p>Cargando capacitaciones...</p>
    </div>
  `;
  try {
    const url = puedeGestionar
      ? "/api/capacitaciones"
      : "/api/capacitaciones?empleadoId=" + encodeURIComponent(usuario.phone);
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error("No fue posible consultar las capacitaciones.");
    }
    const dataApi = await respuesta.json();
    const capacitacionesRaw = Array.isArray(dataApi) ? dataApi : (dataApi.capacitaciones || []);
    cacheCapacitacionesLista = capacitacionesRaw;
    const capacitaciones = puedeGestionar
      ? capacitacionesRaw
      : capacitacionesRaw.filter((c) => normalizarTexto(c.estado_empleado) !== "completada");
    let contenido = `
      <div class="card">
        <h2>🎓 Capacitaciones AYAX</h2>
        <p>Bienvenido, ${escaparHTMLCap(usuario.name)}.</p>
      </div>
    `;
    if (puedeGestionar) {
      contenido += `
        <div class="card">
          <h3>Gestión de capacitaciones</h3>
          <p>Crea, modifica, elimina, previsualiza y consulta resultados de las capacitaciones.</p>
          <button
            type="button"
            class="btn-primary"
            onclick="mostrarFormularioCapacitacion()"
          >
            ➕ Crear nueva capacitación
          </button>
          <div id="formulario-capacitacion"></div>
        </div>
      `;
    }
    if (!capacitaciones.length) {
      contenido += `
        <div class="card">
          <p class="empty-msg">${
            puedeGestionar
              ? "No hay capacitaciones creadas por el momento."
              : "¡Estás al día! No tienes capacitaciones pendientes por resolver."
          }</p>
        </div>
      `;
    } else {
      contenido += capacitaciones.map((c) => {
        const idEsc = escaparHTMLCap(c.id);
        const destEsc = escaparHTMLCap(c.destinatario_id || "");
        if (puedeGestionar) {
          return `
            <div class="card" style="margin-bottom:12px;">
              <h3>${escaparHTMLCap(c.titulo)}</h3>
              <p>${escaparHTMLCap(c.descripcion || "")}</p>
              <p><strong>Audiencia:</strong> ${escaparHTMLCap(c.audiencia || "todos")} · <strong>Fecha evaluación:</strong> ${escaparHTMLCap(c.fecha_evaluacion || c.fechaEvaluacion || "")}</p>
              <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
                <button type="button" class="btn-primary" style="width:auto;" onclick="verSeguimientoCapacitacion('${idEsc}')">📊 Resultados y seguimiento</button>
                <button type="button" class="btn-secondary-small" onclick="verVistaPreviaCapacitacionGuardada('${idEsc}')">👁️ Ver como empleado</button>
                <button type="button" class="btn-secondary-small" onclick="editarCapacitacionExistente('${idEsc}')">✏️ Modificar</button>
                <button type="button" class="btn-danger-small" style="margin-top:0;" onclick="eliminarCapacitacionExistente('${idEsc}')">🗑️ Eliminar</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="card" style="margin-bottom:12px;">
            <h3>${escaparHTMLCap(c.titulo)}</h3>
            <p>${escaparHTMLCap(c.descripcion || "")}</p>
            <p><strong>Fecha de evaluación:</strong> ${escaparHTMLCap(c.fecha_evaluacion || c.fechaEvaluacion || "")}</p>
            <button type="button" class="btn-primary" onclick="abrirCapacitacion('${idEsc}', '${destEsc}')">▶ Iniciar capacitación</button>
          </div>
        `;
      }).join("");
    }
    root.innerHTML = contenido;
  } catch (error) {
    console.error("Error cargando capacitaciones:", error);
    root.innerHTML = `
      <div class="card">
        <h2>🎓 Capacitaciones AYAX</h2>
        <p>No fue posible cargar las capacitaciones.</p>
        <p>Verifica la conexión con el servidor.</p>
      </div>
    `;
  }
}
async function abrirCapacitacion(capacitacionId, destinatarioId) {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  const usuario = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  const destFinal = destinatarioId || usuario?.phone || "";
  root.innerHTML = `
    <div class="card">
      <h2>🎓 Cargando capacitación...</h2>
    </div>
  `;
  try {
    const respuesta = await fetch(`/api/capacitaciones?id=${encodeURIComponent(capacitacionId)}`);
    if (!respuesta.ok) {
      throw new Error("No fue posible abrir la capacitación.");
    }
    const datos = await respuesta.json();
    const capacitacion = datos.capacitacion;
    const preguntas = datos.preguntas || [];
    const archivos = datos.archivos || [];
    if (!preguntas.length) {
      throw new Error("Esta capacitación todavía no tiene preguntas.");
    }
    let contenido = `
      <div class="card">
        <h2>🎓 ${escaparHTMLCap(capacitacion.titulo)}</h2>
        <p>${escaparHTMLCap(capacitacion.descripcion || "")}</p>
        ${capacitacion.contenido ? `<div style="white-space:pre-line;">${escaparHTMLCap(capacitacion.contenido)}</div>` : ""}
      </div>
    `;
    contenido += renderMediaCapacitacionHTML(archivos);
    contenido += `
      <div class="card">
        <h3>📝 Evaluación</h3>
        <form id="formulario-evaluacion">
    `;
    preguntas.forEach((pregunta, indice) => {
      contenido += `
        <div class="form-group" style="margin-bottom:20px;">
          <p><strong>${indice + 1}. ${escaparHTMLCap(pregunta.pregunta)}</strong></p>
      `;
      (pregunta.opciones || []).forEach((opcion) => {
        const textoOp = opcion.opcion || opcion.texto || "";
        contenido += `
          <label style="display:flex; align-items:center; gap:10px; margin:12px 0; cursor:pointer; line-height:1.5;">
            <input
              type="radio"
              name="pregunta-${escaparHTMLCap(pregunta.id)}"
              value="${escaparHTMLCap(opcion.id)}"
              data-opcion-texto="${escaparHTMLCap(textoOp)}"
              required
              style="width:18px; height:18px; min-width:18px; margin:0; flex-shrink:0;"
            >
            <span>${escaparHTMLCap(textoOp)}</span>
          </label>
        `;
      });
      contenido += `</div>`;
    });
    contenido += `
          <button type="submit" class="btn-primary">Enviar evaluación</button>
        </form>
        <button type="button" class="btn-secondary" onclick="cargarModuloCapacitaciones()">
          Volver a capacitaciones pendientes
        </button>
      </div>
    `;
    root.innerHTML = contenido;
    document.getElementById("formulario-evaluacion").addEventListener("submit", async (evento) => {
      evento.preventDefault();
      const respuestas = preguntas.map((pregunta) => {
        const seleccionada = document.querySelector(`input[name="pregunta-${pregunta.id}"]:checked`);
        return {
          preguntaId: pregunta.id,
          preguntaTexto: pregunta.pregunta || "",
          opcionId: seleccionada ? seleccionada.value : null,
          respuestaTexto: seleccionada ? (seleccionada.dataset.opcionTexto || "") : ""
        };
      });
      if (respuestas.some((r) => !r.opcionId)) {
        alert("Debes responder todas las preguntas.");
        return;
      }
      const boton = evento.target.querySelector('button[type="submit"]');
      boton.disabled = true;
      boton.textContent = "Enviando evaluación...";
      try {
        const envio = await fetch("/api/capacitaciones", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            accion: "responder",
            capacitacionId,
            destinatarioId: destFinal,
            empleadoId: usuario?.phone || "",
            empleadoNombre: usuario?.name || "",
            empleadoCargo: usuario?.cargo || "",
            fechaRespuesta: obtenerFechaLocalYYYYMMDD(),
            horaRespuesta: horaActualHHMM(),
            respuestas
          })
        });
        const resultado = await envio.json();
        if (!envio.ok) {
          throw new Error(resultado.error || "No se pudo enviar la evaluación.");
        }
        cacheCapacitacionesLista = (cacheCapacitacionesLista || []).filter(
          (c) => String(c.id) !== String(capacitacionId)
        );
        const porcentaje = Number(resultado.resultado?.porcentaje ?? 0);
        root.innerHTML = `
          <div class="card">
            <h2>✅ Evaluación enviada</h2>
            <h3>Resultado: ${porcentaje.toFixed(1)}%</h3>
            <p>Esta capacitación ya quedó registrada como resuelta y retirada de tus pendientes.</p>
            <p class="muted" style="font-size:0.82rem;">Actualizando tu panel...</p>
            <button type="button" class="btn-primary" onclick="cargarModuloCapacitaciones()">
              Ir a pendientes ahora
            </button>
          </div>
        `;
        setTimeout(() => {
          const formEvaluacionActivo = document.getElementById("formulario-evaluacion");
          if (!formEvaluacionActivo && document.getElementById("capacitaciones-root")) {
            cargarModuloCapacitaciones();
          }
        }, 4000);
      } catch (error) {
        alert(error.message);
        boton.disabled = false;
        boton.textContent = "Enviar evaluación";
      }
    });
  } catch (error) {
    console.error("Error abriendo capacitación:", error);
    root.innerHTML = `
      <div class="card">
        <p>${escaparHTMLCap(error.message)}</p>
        <button type="button" class="btn-primary" onclick="cargarModuloCapacitaciones()">Volver</button>
      </div>
    `;
  }
}
function mostrarFormularioCapacitacion(datosEdicion = null) {
  const contenedor = document.getElementById("formulario-capacitacion");
  if (!contenedor) return;
  contadorPreguntasCap = 0;
  const esEdicion = Boolean(datosEdicion && datosEdicion.capacitacion);
  const cap = datosEdicion?.capacitacion || {};
  const preguntasIniciales = Array.isArray(datosEdicion?.preguntas) ? datosEdicion.preguntas : [];
  const archivosIniciales = Array.isArray(datosEdicion?.archivos) ? datosEdicion.archivos : [];
  window._capArchivosEditando = [...archivosIniciales];
  contenedor.innerHTML = `
    <div class="card" style="margin-top:20px; border:2px solid #040B5D;">
      <h3>${esEdicion ? "✏️ Modificar capacitación" : "📝 Nueva capacitación"}</h3>
      <input type="hidden" id="cap-edit-id" value="${escaparHTMLCap(cap.id || "")}">
      <label><strong>Título de la capacitación</strong></label>
      <input type="text" id="cap-titulo" class="form-control" placeholder="Ej. Seguridad industrial" value="${escaparHTMLCap(cap.titulo || "")}">
      <br>
      <label><strong>Descripción</strong></label>
      <textarea id="cap-descripcion" class="form-control" rows="3" placeholder="Describe el objetivo de la capacitación">${escaparHTMLCap(cap.descripcion || "")}</textarea>
      <br>
      <label><strong>Contenido de la capacitación</strong></label>
      <textarea id="cap-contenido" class="form-control" rows="6" placeholder="Escribe aquí el material que deben estudiar los empleados">${escaparHTMLCap(cap.contenido || "")}</textarea>
      <br>
      <label><strong>¿A quién va dirigida?</strong></label>
      <select id="cap-audiencia" class="form-control">
        <option value="operarios" ${cap.audiencia === "operarios" ? "selected" : ""}>Operarios</option>
        <option value="administrativos" ${cap.audiencia === "administrativos" ? "selected" : ""}>Administrativos</option>
        <option value="todos" ${(cap.audiencia || "todos") === "todos" ? "selected" : ""}>Todos (Operarios y Administrativos)</option>
      </select>
      <br>
      <label><strong>Fecha de evaluación</strong></label>
      <input type="date" id="cap-fecha" class="form-control" value="${escaparHTMLCap((cap.fecha_evaluacion || cap.fechaEvaluacion || "").slice(0, 10))}">
      <br>
      <label><strong>Fotos y videos de apoyo</strong></label>
      <div id="cap-archivos-actuales" style="margin-bottom:8px;">
        ${archivosIniciales.length ? archivosIniciales.map((a, idx) => `
          <div style="display:inline-flex; align-items:center; gap:6px; background:#f1f5f9; padding:4px 8px; border-radius:6px; margin:2px; font-size:0.78rem;">
            <span>${escaparHTMLCap(a.nombre || a.tipo || "Archivo")}</span>
            <button type="button" onclick="quitarArchivoEdicion(${idx})" style="background:#fee2e2; color:#b91c1c; border:none; border-radius:4px; cursor:pointer; padding:0 5px;">✕</button>
          </div>
        `).join("") : ""}
      </div>
      <input
        type="file"
        id="cap-archivos"
        class="form-control"
        accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
        multiple
      >
      <p style="font-size:12px;color:#777;">Puedes seleccionar varias fotos y videos.</p>
      <hr>
      <h3>📋 Evaluación</h3>
      <div id="cap-preguntas"></div>
      <button type="button" class="btn-secondary" onclick="agregarPreguntaCapacitacion()">➕ Agregar pregunta</button>
      <br><br>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <button type="button" class="btn-primary" style="width:auto;" onclick="guardarNuevaCapacitacion()">💾 ${esEdicion ? "Guardar cambios" : "Guardar capacitación"}</button>
        <button type="button" class="btn-secondary-small" onclick="mostrarVistaPreviaDesdeFormulario()">👁️ Vista previa empleado</button>
        <button type="button" class="btn-secondary" onclick="window._capArchivosEditando=[]; document.getElementById('formulario-capacitacion').innerHTML=''">Cancelar</button>
      </div>
    </div>
  `;
  if (preguntasIniciales.length) {
    preguntasIniciales.forEach((preg) => agregarPreguntaCapacitacion(preg));
  } else {
    agregarPreguntaCapacitacion();
  }
}
function quitarArchivoEdicion(index) {
  if (!Array.isArray(window._capArchivosEditando)) return;
  window._capArchivosEditando.splice(index, 1);
  const cont = document.getElementById("cap-archivos-actuales");
  if (!cont) return;
  cont.innerHTML = window._capArchivosEditando.map((a, idx) => `
    <div style="display:inline-flex; align-items:center; gap:6px; background:#f1f5f9; padding:4px 8px; border-radius:6px; margin:2px; font-size:0.78rem;">
      <span>${escaparHTMLCap(a.nombre || a.tipo || "Archivo")}</span>
      <button type="button" onclick="quitarArchivoEdicion(${idx})" style="background:#fee2e2; color:#b91c1c; border:none; border-radius:4px; cursor:pointer; padding:0 5px;">✕</button>
    </div>
  `).join("");
}
function agregarPreguntaCapacitacion(preguntaData = null) {
  const contenedor = document.getElementById("cap-preguntas");
  if (!contenedor) return;
  contadorPreguntasCap++;
  const numero = contadorPreguntasCap;
  const pregunta = document.createElement("div");
  pregunta.className = "card";
  pregunta.style.marginTop = "12px";
  pregunta.dataset.pregunta = numero;
  pregunta.innerHTML = `
    <h4>Pregunta ${numero}</h4>
    <input type="text" class="form-control pregunta-texto" placeholder="Escribe la pregunta" value="${escaparHTMLCap(preguntaData?.pregunta || "")}">
    <div class="opciones-pregunta"></div>
    <button type="button" class="btn-secondary" onclick="agregarOpcionCapacitacion(this)">➕ Agregar opción</button>
    <button type="button" class="btn-secondary" onclick="this.closest('[data-pregunta]').remove()">🗑️ Eliminar pregunta</button>
  `;
  contenedor.appendChild(pregunta);
  const btnAgregarOp = pregunta.querySelector("button[onclick*='agregarOpcionCapacitacion']");
  const opciones = Array.isArray(preguntaData?.opciones) && preguntaData.opciones.length
    ? preguntaData.opciones
    : [null, null];
  opciones.forEach((op) => agregarOpcionCapacitacion(btnAgregarOp, op));
}
function agregarOpcionCapacitacion(boton, opcionData = null) {
  const pregunta = boton.closest("[data-pregunta]");
  if (!pregunta) return;
  const contenedor = pregunta.querySelector(".opciones-pregunta");
  const opcion = document.createElement("div");
  opcion.style.marginTop = "10px";
  opcion.innerHTML = `
    <input type="text" class="form-control opcion-texto" placeholder="Texto de la respuesta" value="${escaparHTMLCap(opcionData?.opcion || opcionData?.texto || "")}">
    <input
      type="number"
      class="form-control opcion-puntaje"
      placeholder="Puntaje de esta respuesta"
      min="0"
      step="0.01"
      value="${escaparHTMLCap(opcionData?.puntaje ?? 0)}"
      style="margin-top:5px;"
    >
    <button type="button" class="btn-secondary" onclick="this.parentElement.remove()">Eliminar opción</button>
  `;
  contenedor.appendChild(opcion);
}
async function editarCapacitacionExistente(capacitacionId) {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  try {
    const resp = await fetch(`/api/capacitaciones?id=${encodeURIComponent(capacitacionId)}`);
    const datos = resp.ok ? await resp.json() : {};
    const capCache = cacheCapacitacionesLista.find((c) => String(c.id) === String(capacitacionId)) || {};
    const payloadEdicion = {
      capacitacion: datos.capacitacion || capCache,
      preguntas: datos.preguntas || capCache.preguntas || [],
      archivos: datos.archivos || capCache.archivos || []
    };
    if (!document.getElementById("formulario-capacitacion")) {
      await cargarModuloCapacitaciones();
    }
    mostrarFormularioCapacitacion(payloadEdicion);
    document.getElementById("formulario-capacitacion")?.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    console.error("Error cargando capacitación para editar:", err);
    alert("No fue posible cargar la capacitación para modificar.");
  }
}
async function eliminarCapacitacionExistente(capacitacionId) {
  if (!confirm("¿Seguro que deseas eliminar esta capacitación? Se perderán sus asignaciones y respuestas.")) {
    return;
  }
  try {
    let resp = await fetch(`/api/capacitaciones?id=${encodeURIComponent(capacitacionId)}`, {
      method: "DELETE"
    });
    if (!resp.ok) {
      resp = await fetch("/api/capacitaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accion: "eliminar",
          capacitacionId,
          id: capacitacionId
        })
      });
    }
    const resJson = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(resJson.error || "No se pudo eliminar la capacitación.");
    }
    alert("Capacitación eliminada correctamente.");
    await cargarModuloCapacitaciones();
  } catch (err) {
    console.error("Error eliminando capacitación:", err);
    alert(err.message || "Ocurrió un error al eliminar la capacitación.");
  }
}
async function guardarNuevaCapacitacion() {
  const editId = (document.getElementById("cap-edit-id")?.value || "").trim();
  const esEdicion = Boolean(editId);
  const titulo = document.getElementById("cap-titulo").value.trim();
  const descripcion = document.getElementById("cap-descripcion").value.trim();
  const contenido = document.getElementById("cap-contenido").value.trim();
  const audiencia = document.getElementById("cap-audiencia").value;
  const fechaEvaluacion = document.getElementById("cap-fecha").value;
  const usuario = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  if (!usuario) {
    alert("Debes iniciar sesión.");
    return;
  }
  if (!titulo || !fechaEvaluacion) {
    alert("Debes ingresar el título y la fecha de evaluación.");
    return;
  }
  const preguntasDOM = document.querySelectorAll("#cap-preguntas [data-pregunta]");
  const preguntas = [];
  for (const elemento of preguntasDOM) {
    const pregunta = elemento.querySelector(".pregunta-texto").value.trim();
    const opcionesDOM = elemento.querySelectorAll(".opciones-pregunta > div");
    const opciones = [];
    for (const opcionDOM of opcionesDOM) {
      const texto = opcionDOM.querySelector(".opcion-texto").value.trim();
      const puntaje = opcionDOM.querySelector(".opcion-puntaje").value;
      if (!texto || puntaje === "" || !Number.isFinite(Number(puntaje))) {
        alert("Completa todas las opciones y sus puntajes.");
        return;
      }
      opciones.push({
        opcion: texto,
        puntaje: Number(puntaje)
      });
    }
    if (!pregunta || opciones.length < 2) {
      alert("Cada pregunta necesita texto y al menos dos opciones.");
      return;
    }
    preguntas.push({ pregunta, opciones });
  }
  if (!preguntas.length) {
    alert("Debes crear al menos una pregunta.");
    return;
  }
  const usuarios = getDBUsers();
  const destinatarios = usuarios
    .filter((u) => {
      const rol = normalizarTexto(u.role);
      const esOperario = ["operario", "operario_horas"].includes(rol);
      const esAdministrativo = ["contabilidad", "redes", "proyectos"].includes(rol);
      if (audiencia === "operarios") return esOperario;
      if (audiencia === "administrativos") return esAdministrativo;
      if (audiencia === "todos") return esOperario || esAdministrativo;
      return false;
    })
    .map((u) => {
      const rol = normalizarTexto(u.role);
      const etiquetaEmpleado = ["operario", "operario_horas"].includes(rol)
        ? "operarios"
        : "administrativos";
      return {
        empleadoId: String(u.phone),
        empleadoNombre: u.name,
        empleadoCargo: u.cargo || "",
        etiqueta: etiquetaEmpleado
      };
    })
    .filter((u) => u.empleadoId);
  if (!destinatarios.length) {
    alert("No hay empleados registrados para esta audiencia.");
    return;
  }
  const boton = document.querySelector(
    '#formulario-capacitacion button[onclick="guardarNuevaCapacitacion()"]'
  );
  if (boton) {
    boton.disabled = true;
    boton.textContent = "Guardando...";
  }
  try {
    const archivos = Array.isArray(window._capArchivosEditando)
      ? [...window._capArchivosEditando]
      : [];
    const archivosSeleccionados = Array.from(
      document.getElementById("cap-archivos")?.files || []
    );
    for (const archivo of archivosSeleccionados) {
      const archivoBase64 = await new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.onload = () => resolve(lector.result);
        lector.onerror = () => reject(new Error(`No se pudo leer ${archivo.name}`));
        lector.readAsDataURL(archivo);
      });
      const url = await subirArchivoADrive(archivoBase64, archivo.name, archivo.type);
      if (!url) {
        throw new Error(`No se pudo subir el archivo: ${archivo.name}`);
      }
      archivos.push({
        tipo: archivo.type.startsWith("image/") ? "imagen" : "video",
        url: normalizarUrlMedia(url),
        nombre: archivo.name
      });
    }
    const payload = {
      accion: esEdicion ? "editar" : "crear",
      capacitacionId: esEdicion ? editId : undefined,
      capacitacion: {
        ...(esEdicion ? { id: editId } : {}),
        titulo,
        descripcion,
        contenido,
        audiencia,
        fechaEvaluacion,
        creadoPor: usuario.name || ""
      },
      destinatarios,
      archivos,
      preguntas
    };
    let respuesta = await fetch("/api/capacitaciones", {
      method: esEdicion ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (esEdicion && !respuesta.ok) {
      respuesta = await fetch("/api/capacitaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }
    const resultado = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(resultado.error || "No fue posible guardar la capacitación.");
    }
    window._capArchivosEditando = [];
    alert(esEdicion ? "¡Capacitación modificada correctamente!" : "¡Capacitación creada y asignada correctamente!");
    await cargarModuloCapacitaciones();
  } catch (error) {
    console.error("Error guardando capacitación:", error);
    alert(error.message || "Ocurrió un error al guardar.");
    if (boton) {
      boton.disabled = false;
      boton.textContent = esEdicion ? "💾 Guardar cambios" : "💾 Guardar capacitación";
    }
  }
}
async function verSeguimientoCapacitacion(capacitacionId) {
  const root = document.getElementById("capacitaciones-root");
  if (!root) return;
  root.innerHTML = `<div class="card"><h2>📊 Cargando resultados y seguimiento...</h2></div>`;
  try {
    const resp = await fetch(`/api/capacitaciones?id=${encodeURIComponent(capacitacionId)}`);
    const datos = resp.ok ? await resp.json() : {};
    const capCache = cacheCapacitacionesLista.find((c) => String(c.id) === String(capacitacionId)) || {};
    const cap = datos.capacitacion || capCache;
    const preguntas = Array.isArray(datos.preguntas) ? datos.preguntas : (cap.preguntas || []);
    const usuariosDB = getDBUsers();
    const mapaUsuarios = new Map(usuariosDB.map((u) => [String(u.phone), u]));
    const destinatariosRaw = Array.isArray(datos.destinatarios)
      ? datos.destinatarios
      : (Array.isArray(cap.destinatarios) ? cap.destinatarios : []);
    const respuestasRaw = Array.isArray(datos.respuestas)
      ? datos.respuestas
      : (Array.isArray(datos.resultados) ? datos.resultados : (Array.isArray(cap.respuestas) ? cap.respuestas : []));
    const respondidosMap = new Map();
    respuestasRaw.forEach((r) => {
      const empId = String(r.empleadoId || r.empleado_id || r.destinatario_id || r.phone || "");
      const uInfo = mapaUsuarios.get(empId) || {};
      const nombre = r.empleadoNombre || r.empleado_nombre || r.nombre || uInfo.name || empId || "Empleado";
      const cargo = r.empleadoCargo || r.empleado_cargo || r.cargo || uInfo.cargo || "No registrado";
      const fecha = r.fechaRespuesta || r.fecha_respuesta || (r.created_at ? String(r.created_at).slice(0, 10) : obtenerFechaLocalYYYYMMDD());
      const hora = r.horaRespuesta || r.hora_respuesta || (r.created_at && String(r.created_at).includes("T") ? String(r.created_at).split("T")[1].slice(0, 5) : "");
      const porcentaje = Number(r.porcentaje ?? r.resultado ?? 0);
      const detallesResp = Array.isArray(r.respuestas) ? r.respuestas : (Array.isArray(r.detalle) ? r.detalle : []);
      respondidosMap.set(empId || nombre, {
        empleadoId: empId,
        nombre,
        cargo,
        fecha,
        hora,
        porcentaje: Number.isFinite(porcentaje) ? porcentaje : 0,
        respuestas: detallesResp
      });
    });
    const listaDestinatarios = destinatariosRaw.length
      ? destinatariosRaw.map((d) => {
          const empId = String(d.empleadoId || d.empleado_id || d.phone || "");
          const uInfo = mapaUsuarios.get(empId) || {};
          return {
            empleadoId: empId,
            nombre: d.empleadoNombre || d.empleado_nombre || uInfo.name || empId || "Empleado",
            cargo: d.empleadoCargo || d.empleado_cargo || uInfo.cargo || "No registrado"
          };
        })
      : usuariosDB
          .filter((u) => {
            const rol = normalizarTexto(u.role);
            const aud = normalizarTexto(cap.audiencia || "todos");
            const esOp = ["operario", "operario_horas"].includes(rol);
            const esAdm = ["contabilidad", "redes", "proyectos"].includes(rol);
            if (aud === "operarios") return esOp;
            if (aud === "administrativos") return esAdm;
            return esOp || esAdm;
          })
          .map((u) => ({
            empleadoId: String(u.phone),
            nombre: u.name,
            cargo: u.cargo || "No registrado"
          }));
    const respondidosList = Array.from(respondidosMap.values());
    const idsRespondidos = new Set(respondidosList.map((x) => x.empleadoId).filter(Boolean));
    const nombresRespondidos = new Set(respondidosList.map((x) => normalizarTexto(x.nombre)));
    const faltantesList = listaDestinatarios.filter((d) => {
      const yaPorId = d.empleadoId && idsRespondidos.has(d.empleadoId);
      const yaPorNombre = d.nombre && nombresRespondidos.has(normalizarTexto(d.nombre));
      return !yaPorId && !yaPorNombre;
    });
    const totalAsignados = Math.max(listaDestinatarios.length, respondidosList.length, 1);
    const progresoPct = Math.min(100, Number(((respondidosList.length / totalAsignados) * 100).toFixed(1)));
    const promedioAcierto = respondidosList.length
      ? Number((respondidosList.reduce((acc, item) => acc + item.porcentaje, 0) / respondidosList.length).toFixed(1))
      : 0;
    const graficosPreguntas = preguntas.map((preg, idx) => {
      const opciones = Array.isArray(preg.opciones) ? preg.opciones : [];
      const maxPuntaje = opciones.reduce((m, o) => Math.max(m, Number(o.puntaje || 0)), 0);
      let sumaPct = 0;
      let contResp = 0;
      respondidosList.forEach((respEmp) => {
        const hallada = (respEmp.respuestas || []).find(
          (item) => String(item.preguntaId) === String(preg.id) || normalizarTexto(item.preguntaTexto) === normalizarTexto(preg.pregunta)
        );
        if (hallada) {
          contResp++;
          const opEncontrada = opciones.find((o) => String(o.id) === String(hallada.opcionId));
          const puntajeObtenido = Number(hallada.puntaje ?? opEncontrada?.puntaje ?? 0);
          if (maxPuntaje > 0) {
            sumaPct += Math.min(100, Math.max(0, (puntajeObtenido / maxPuntaje) * 100));
          } else {
            sumaPct += respEmp.porcentaje;
          }
        }
      });
      const pctPregunta = contResp > 0 ? Number((sumaPct / contResp).toFixed(1)) : 0;
      return {
        numero: idx + 1,
        pregunta: preg.pregunta || `Pregunta ${idx + 1}`,
        pct: pctPregunta
      };
    });
    window._ultimoInformeCapacitacion = {
      titulo: cap.titulo || "Capacitación",
      fechaEvaluacion: cap.fecha_evaluacion || cap.fechaEvaluacion || "",
      progresoPct,
      promedioAcierto,
      respondidosList,
      faltantesList,
      graficosPreguntas
    };
    const diagnosticoComprension = !respondidosList.length
      ? `<span style="color:#64748b;">Sin respuestas aún para medir comprensión.</span>`
      : promedioAcierto >= 80
        ? `<span style="color:#16a34a; font-weight:700;">Nivel alto de comprensión (${promedioAcierto}%). Tema comprendido.</span>`
        : promedioAcierto >= 60
          ? `<span style="color:#d97706; font-weight:700;">Comprensión intermedia (${promedioAcierto}%). Se sugiere reforzar puntos clave.</span>`
          : `<span style="color:#dc2626; font-weight:700;">Comprensión baja (${promedioAcierto}%). Se recomienda reforzar la capacitación.</span>`;
    const barrasPreguntasHtml = graficosPreguntas.length
      ? graficosPreguntas.map((g) => {
          const colorBarra = g.pct >= 80 ? "#16a34a" : (g.pct >= 60 ? "#d97706" : "#dc2626");
          return `
            <div style="margin-bottom:10px;">
              <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:4px;">
                <span><strong>P${g.numero}:</strong> ${escaparHTMLCap(g.pregunta)}</span>
                <strong style="color:${colorBarra};">${g.pct.toFixed(1)}%</strong>
              </div>
              <div style="width:100%; height:10px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                <div style="width:${Math.min(100, Math.max(0, g.pct))}%; height:100%; background:${colorBarra};"></div>
              </div>
            </div>
          `;
        }).join("")
      : `<p class="muted" style="font-size:0.82rem;">Promedio general de acierto: <strong>${promedioAcierto.toFixed(1)}%</strong></p>`;
    const respondidosHtml = respondidosList.length
      ? respondidosList.map((r) => {
          const respTexto = Array.isArray(r.respuestas) && r.respuestas.length
            ? r.respuestas.map((item, i) => `<div>• ${escaparHTMLCap(item.preguntaTexto || `P${i + 1}`)}: <strong>${escaparHTMLCap(item.respuestaTexto || item.opcionId || "-")}</strong></div>`).join("")
            : `<div class="muted">Sin detalle de respuestas</div>`;
          return `
            <div style="border:1px solid #cbd5e1; border-radius:8px; padding:10px; margin-bottom:8px; background:#f8fafc; font-size:0.82rem;">
              <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <strong>${escaparHTMLCap(r.nombre)}</strong>
                <span style="font-weight:700; color:#040B5D;">Resultado: ${r.porcentaje.toFixed(1)}%</span>
              </div>
              <div class="muted">Cargo: ${escaparHTMLCap(r.cargo)} · Fecha: ${escaparHTMLCap(formatearFechaDDMMAAAA(r.fecha))} ${escaparHTMLCap(r.hora)}</div>
              <div style="margin-top:6px;">${respTexto}</div>
            </div>
          `;
        }).join("")
      : `<p class="empty-msg">Nadie ha respondido esta capacitación todavía.</p>`;
    const faltantesHtml = faltantesList.length
      ? `<ul style="padding-left:18px; font-size:0.84rem; margin-top:6px;">
          ${faltantesList.map((f) => `<li style="margin-bottom:4px;"><strong>${escaparHTMLCap(f.nombre)}</strong> — ${escaparHTMLCap(f.cargo)}</li>`).join("")}
        </ul>`
      : `<p style="color:#16a34a; font-weight:700; font-size:0.85rem;">✅ Todos los destinatarios ya respondieron (100%).</p>`;
    root.innerHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <h2 style="margin:0;">📊 ${escaparHTMLCap(cap.titulo || "Capacitación")}</h2>
          <button type="button" class="btn-back" onclick="cargarModuloCapacitaciones()">Volver</button>
        </div>
        <p class="muted" style="margin-top:6px;">${escaparHTMLCap(cap.descripcion || "")}</p>
        <div style="margin-top:12px;">
          <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:700; color:#040B5D; margin-bottom:6px;">
            <span>Progreso de respuestas (${respondidosList.length} de ${listaDestinatarios.length || respondidosList.length})</span>
            <span>${progresoPct.toFixed(1)}%</span>
          </div>
          <div style="width:100%; height:14px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
            <div style="width:${progresoPct}%; height:100%; background:#27ae60; transition:width 0.3s ease;"></div>
          </div>
        </div>
        <div style="margin-top:16px; padding:12px; border:1px solid #DDC9B8; border-radius:8px; background:#fdfbf7;">
          <h3 style="margin-top:0; font-size:0.95rem;">📈 Porcentajes de acierto y nivel de comprensión</h3>
          <p style="font-size:0.85rem; margin-bottom:10px;">Promedio general: <strong>${promedioAcierto.toFixed(1)}%</strong> — ${diagnosticoComprension}</p>
          ${barrasPreguntasHtml}
        </div>
        <div style="margin-top:14px;">
          <button type="button" class="btn-primary" style="background:#27ae60;" onclick="exportarExcelCapacitacion()">
            📥 Descargar informe en Excel (.xls)
          </button>
        </div>
      </div>
      <div class="card">
        <h3>✅ Quienes ya respondieron (${respondidosList.length})</h3>
        ${respondidosHtml}
      </div>
      <div class="card">
        <h3>⏳ Quienes faltan por responder (${faltantesList.length})</h3>
        ${faltantesHtml}
      </div>
    `;
  } catch (err) {
    console.error("Error cargando seguimiento de capacitación:", err);
    root.innerHTML = `
      <div class="card">
        <p>No fue posible cargar los resultados de la capacitación.</p>
        <button type="button" class="btn-primary" onclick="cargarModuloCapacitaciones()">Volver</button>
      </div>
    `;
  }
}
function exportarExcelCapacitacion() {
  const inf = window._ultimoInformeCapacitacion;
  if (!inf) {
    alert("No hay datos de informe disponibles para exportar.");
    return;
  }
  const filasRespondidos = (inf.respondidosList || []).map((r) => {
    const respResumen = (r.respuestas || [])
      .map((item, i) => `${item.preguntaTexto || "P" + (i + 1)}: ${item.respuestaTexto || item.opcionId || ""}`)
      .join(" | ");
    return `
      <tr>
        <td>Respondido</td>
        <td>${escaparHTMLCap(r.nombre)}</td>
        <td>${escaparHTMLCap(r.cargo)}</td>
        <td>${escaparHTMLCap(r.fecha)}</td>
        <td>${escaparHTMLCap(r.hora)}</td>
        <td>${Number(r.porcentaje || 0).toFixed(1)}%</td>
        <td>${escaparHTMLCap(respResumen)}</td>
      </tr>
    `;
  }).join("");
  const filasFaltantes = (inf.faltantesList || []).map((f) => `
    <tr>
      <td>Pendiente</td>
      <td>${escaparHTMLCap(f.nombre)}</td>
      <td>${escaparHTMLCap(f.cargo)}</td>
      <td>-</td>
      <td>-</td>
      <td>0.0%</td>
      <td>Sin responder</td>
    </tr>
  `).join("");
  const filasAciertoPregunta = (inf.graficosPreguntas || []).map((g) => `
    <tr>
      <td colspan="5">Pregunta ${g.numero}: ${escaparHTMLCap(g.pregunta)}</td>
      <td>${Number(g.pct || 0).toFixed(1)}%</td>
      <td>${g.pct >= 80 ? "Comprendido" : "Reforzar"}</td>
    </tr>
  `).join("");
  const htmlExcel = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="UTF-8"></head>
    <body>
      <table border="1">
        <thead>
          <tr><th colspan="7">Capacitación: ${escaparHTMLCap(inf.titulo)} | Progreso: ${inf.progresoPct}% | Promedio Acierto: ${inf.promedioAcierto}%</th></tr>
          <tr>
            <th>Estado</th>
            <th>Nombre</th>
            <th>Cargo</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Resultado / Acierto</th>
            <th>Respuestas / Observación</th>
          </tr>
        </thead>
        <tbody>
          ${filasRespondidos}
          ${filasFaltantes}
          ${filasAciertoPregunta ? `<tr><th colspan="7">Acierto por pregunta</th></tr>${filasAciertoPregunta}` : ""}
        </tbody>
      </table>
    </body>
    </html>
  `;
  const blob = new Blob([htmlExcel], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `capacitacion_${String(inf.titulo || "reporte").replace(/[^a-zA-Z0-9_-]/g, "_")}_${obtenerFechaLocalYYYYMMDD()}.xls`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
function horaActualHHMM() {
  const ahora = new Date();
  return `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;
}
function obtenerFechaLocalYYYYMMDD(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function formatearFechaDDMMAAAA(fechaStr) {
  if (!fechaStr || !fechaStr.includes("-")) return fechaStr || "";
  const [y, m, d] = fechaStr.split("-");
  return `${d}/${m}/${y}`;
}
function obtenerClaveMes(fechaStr) {
  if (!fechaStr || fechaStr.length < 7) return obtenerFechaLocalYYYYMMDD().slice(0, 7);
  return fechaStr.slice(0, 7);
}
function formatearNombreMes(claveMes) {
  const [y, m] = claveMes.split("-").map(Number);
  const nombres = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  const nombreMes = nombres[(m || 1) - 1] || "Mes";
  return `${nombreMes} ${y} (${claveMes})`;
}
// ==========================================
// ROL PROYECTOS
// ==========================================
function renderMenuProyectos() {
  document.getElementById("grid-proyectos-menu")?.classList.remove("hidden");
  document.getElementById("subvista-proyectos-container")?.classList.add("hidden");
}
function volverMenuProyectos() {
  renderMenuProyectos();
}
function abrirFormularioCrearTarea() {
  const { code } = getNextConsecutivoGP();
  const ops = getDBOperadores().map((o) => `<option value="${o}">${o}</option>`).join("");
  const vehs = getDBVehiculos().map((v) => `<option value="${v.etiqueta}">${v.etiqueta}</option>`).join("");
  document.getElementById("grid-proyectos-menu").classList.add("hidden");
  const container = document.getElementById("subvista-proyectos-container");
  const body = document.getElementById("subvista-proyectos-body");
  document.getElementById("subvista-proyectos-titulo").innerText = `Crear Tarea (${code})`;
  container.classList.remove("hidden");
  body.innerHTML = `
    <form id="form-crear-tarea-proyectos">
      <div class="form-group">
        <label>Consecutivo Automático</label>
        <input type="text" value="${code}" disabled style="background:#f1f5f9; font-weight:700;">
      </div>
      <div class="form-group">
        <label>Título de la Tarea *</label>
        <input type="text" id="p-titulo" placeholder="Ej: Izaje de estructura metálica" required>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1;">
          <label>Fecha Inicio *</label>
          <input type="date" id="p-fecha" value="${obtenerFechaLocalYYYYMMDD()}" required>
        </div>
        <div class="form-group" style="flex:1;">
          <label>Hora Inicio *</label>
          <input type="time" id="p-hora" value="07:00" required>
        </div>
      </div>
      <div class="form-group">
        <label>Cliente *</label>
        <input type="text" id="p-cliente" placeholder="Nombre del cliente" required>
      </div>
      <div class="form-group">
        <label>Dirección del Cliente *</label>
        <input type="text" id="p-direccion" placeholder="Dirección o ubicación" required>
      </div>
      <div class="form-group">
        <label>Operador *</label>
        <select id="p-operador" required><option value="">-- Seleccione Operador --</option>${ops}</select>
      </div>
      <div class="form-group">
        <label>Equipo Asignado *</label>
        <select id="p-equipo" required><option value="">-- Seleccione Equipo --</option>${vehs}</select>
      </div>
      <div class="form-group">
        <label>Número de Cotización (Opcional)</label>
        <input type="text" id="p-cotizacion" placeholder="Ej: COT-00322">
      </div>
      <button type="submit" class="btn-primary" style="background:#27ae60;">Asignar Tarea</button>
    </form>
  `;
  document.getElementById("form-crear-tarea-proyectos").addEventListener("submit", (e) => {
    e.preventDefault();
    const nuevaTarea = {
      id: code,
      titulo: document.getElementById("p-titulo").value.trim(),
      fechaInicio: document.getElementById("p-fecha").value,
      horaInicio: document.getElementById("p-hora").value,
      cliente: document.getElementById("p-cliente").value.trim(),
      direccion: document.getElementById("p-direccion").value.trim(),
      operador: document.getElementById("p-operador").value,
      maquinaria: document.getElementById("p-equipo").value,
      cotizacion: document.getElementById("p-cotizacion").value.trim(),
      estado: "pendiente",
      fechaCreacion: new Date().toISOString()
    };
    const tasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
    tasks.push(nuevaTarea);
    localStorage.setItem("ayax_tasks_db", JSON.stringify(tasks));
    incrementConsecutivoGP();
    alert(`Tarea ${code} asignada a ${nuevaTarea.operador}. Ya aparece en Tareas Pendientes y en el usuario del operador.`);
    volverMenuProyectos();
  });
}
function verSubVistaProyectos(tipo) {
  document.getElementById("grid-proyectos-menu").classList.add("hidden");
  const container = document.getElementById("subvista-proyectos-container");
  const body = document.getElementById("subvista-proyectos-body");
  container.classList.remove("hidden");
  const titulos = {
    pendientes: "Tareas Pendientes",
    proceso: "Tareas en Proceso",
    finalizadas: "Tareas Finalizadas",
    canceladas: "Tareas Canceladas",
    informes: "Informes"
  };
  document.getElementById("subvista-proyectos-titulo").innerText = titulos[tipo] || "Proyectos";
  if (tipo === "informes") {
    renderInformesProyectos(body);
    return;
  }
  body.innerHTML = `
    <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
      <input type="text" id="filtro-p-codigo" placeholder="Buscar por código..." onkeyup="filtrarListaSubvistaProyectos('${tipo}')" style="flex:1; min-width:120px;">
      <input type="date" id="filtro-p-inicio" onchange="filtrarListaSubvistaProyectos('${tipo}')" style="flex:1; min-width:120px;">
      <input type="date" id="filtro-p-fin" onchange="filtrarListaSubvistaProyectos('${tipo}')" style="flex:1; min-width:120px;">
    </div>
    <div id="lista-subvista-proyectos-content" class="stack"></div>
  `;
  filtrarListaSubvistaProyectos(tipo);
}
function filtrarListaSubvistaProyectos(tipo) {
  const container = document.getElementById("lista-subvista-proyectos-content");
  if (!container) return;
  const cod = (document.getElementById("filtro-p-codigo")?.value || "").toLowerCase().trim();
  const fIni = document.getElementById("filtro-p-inicio")?.value || "";
  const fFin = document.getElementById("filtro-p-fin")?.value || "";
  const tasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const estadoMap = {
    pendientes: "pendiente",
    proceso: "en_proceso",
    finalizadas: "finalizada",
    canceladas: "cancelada"
  };
  const targetEstado = estadoMap[tipo];
  const filtradas = tasks.filter((t) => {
    const st = t.estado || "pendiente";
    if (st !== targetEstado) return false;
    if (cod && !String(t.id).toLowerCase().includes(cod) && !String(t.cliente || "").toLowerCase().includes(cod)) return false;
    const fTarea = t.fechaInicio || (t.fechaCreacion ? t.fechaCreacion.slice(0, 10) : "");
    if (fIni && fTarea < fIni) return false;
    if (fFin && fTarea > fFin) return false;
    return true;
  });
  if (!filtradas.length) {
    container.innerHTML = `<p class="empty-msg">No hay tareas en esta sección con esos filtros.</p>`;
    return;
  }
  container.innerHTML = filtradas.map((t) => {
    const diasHtml = (t.diasDetalle && t.diasDetalle.length)
      ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid #e2e8f0; font-size:0.78rem;">
          ${t.diasDetalle.map((d) => `
            <div style="margin-bottom:6px; background:#f8fafc; padding:6px; border-radius:6px;">
              <strong>Día #${d.dayNum}</strong> · ${d.labor || "N/A"}<br>
              Operador: ${d.operador || "N/A"} · Aparejador: ${d.aparejador || "N/A"} · Equipo: ${d.grua || t.maquinaria || "N/A"}<br>
              Horas: ${d.horasTrabajadas || 0}h · Km/Hr: ${d.kmInicial || "-"} a ${d.kmFinal || "-"} · Comb: ${d.combustibleInicial || "-"}→${d.combustibleFinal || "-"} · Urea: ${d.ureaInicial || "-"}→${d.ureaFinal || "-"}
            </div>
          `).join("")}
        </div>`
      : "";
    return `
      <div class="task-card">
        <div class="task-header">
          <span class="task-code">${t.id} ${t.titulo ? "· " + t.titulo : ""}</span>
          <small style="color:#64748b;">${t.estado}</small>
        </div>
        <p class="task-client"><strong>Cliente:</strong> ${t.cliente}</p>
        <p class="task-client"><strong>Dirección:</strong> ${t.direccion || "N/A"}</p>
        <p class="task-client"><strong>Operador:</strong> ${t.operador || "Sin asignar"} · <strong>Equipo:</strong> ${t.maquinaria || "N/A"}</p>
        <p class="task-client"><strong>Cotización:</strong> ${t.cotizacion || "N/A"} · <strong>Total Horas:</strong> ${t.totalHoras || 0}</p>
        ${diasHtml}
        ${tipo === "pendientes" ? `<button type="button" class="btn-danger-small" style="margin-top:8px;" onclick="cancelarTareaPorProyectos('${t.id}')">Cancelar Tarea</button>` : ""}
      </div>
    `;
  }).join("");
}
function cancelarTareaPorProyectos(id) {
  if (!confirm(`¿Cancelar la tarea ${id}? Al operario se le marcará como cancelada y no podrá iniciar ni registrar.`)) return;
  let tasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  tasks = tasks.map((t) => String(t.id) === String(id) ? { ...t, estado: "cancelada", fechaCancelacion: new Date().toISOString() } : t);
  localStorage.setItem("ayax_tasks_db", JSON.stringify(tasks));
  alert(`Tarea ${id} marcada como cancelada.`);
  filtrarListaSubvistaProyectos("pendientes");
}
function renderInformesProyectos(container) {
  container.innerHTML = `
    <div class="form-group">
      <label>Estado de Tareas</label>
      <select id="inf-p-estado" class="form-control">
        <option value="todas">Todas las Tareas</option>
        <option value="pendiente">Pendientes</option>
        <option value="en_proceso">En Proceso</option>
        <option value="finalizada">Finalizadas</option>
        <option value="cancelada">Canceladas</option>
      </select>
    </div>
    <div class="form-row">
      <div class="form-group" style="flex:1;">
        <label>Fecha Inicio</label>
        <input type="date" id="inf-p-inicio" class="form-control">
      </div>
      <div class="form-group" style="flex:1;">
        <label>Fecha Fin</label>
        <input type="date" id="inf-p-fin" class="form-control">
      </div>
    </div>
    <button type="button" class="btn-primary" onclick="descargarExcelInformesProyectos()" style="background:#27ae60;">Descargar Excel (.xls)</button>
  `;
}
function descargarExcelInformesProyectos() {
  const est = document.getElementById("inf-p-estado")?.value || "todas";
  const fIni = document.getElementById("inf-p-inicio")?.value || "";
  const fFin = document.getElementById("inf-p-fin")?.value || "";
  const tasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const filtradas = tasks.filter((t) => {
    if (est !== "todas" && (t.estado || "pendiente") !== est) return false;
    const fT = t.fechaInicio || (t.fechaCreacion ? t.fechaCreacion.slice(0, 10) : "");
    if (fIni && fT < fIni) return false;
    if (fFin && fT > fFin) return false;
    return true;
  });
  let filasHtml = "";
  filtradas.forEach((t) => {
    const fechaCreacionStr = (t.fechaCreacion || "").slice(0, 10);
    if (t.diasDetalle && t.diasDetalle.length > 0) {
      t.diasDetalle.forEach((d) => {
        filasHtml += `<tr>
          <td>${fechaCreacionStr}</td>
          <td>${t.id}</td>
          <td>${t.cliente || ""}</td>
          <td>${d.direccion || t.direccion || ""}</td>
          <td>${d.operador || t.operador || ""}</td>
          <td>${d.aparejador || ""}</td>
          <td>${d.grua || t.maquinaria || ""}</td>
          <td>${t.cotizacion || ""}</td>
          <td>${t.estado || "pendiente"}</td>
          <td>Día #${d.dayNum}</td>
          <td>${d.horasTrabajadas || 0}</td>
          <td>${d.kmInicial || ""}</td>
          <td>${d.kmFinal || ""}</td>
          <td>${d.combustibleInicial || ""}</td>
          <td>${d.combustibleFinal || ""}</td>
          <td>${d.ureaInicial || ""}</td>
          <td>${d.ureaFinal || ""}</td>
          <td>${d.observaciones || ""}</td>
        </tr>`;
      });
    } else {
      filasHtml += `<tr>
        <td>${fechaCreacionStr}</td>
        <td>${t.id}</td>
        <td>${t.cliente || ""}</td>
        <td>${t.direccion || ""}</td>
        <td>${t.operador || ""}</td>
        <td></td>
        <td>${t.maquinaria || ""}</td>
        <td>${t.cotizacion || ""}</td>
        <td>${t.estado || "pendiente"}</td>
        <td>-</td>
        <td>${t.totalHoras || 0}</td>
        <td></td><td></td><td></td><td></td><td></td><td></td><td></td>
      </tr>`;
    }
  });
  const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body><table border="1">
    <thead><tr>
      <th>Fecha Creación</th><th>Código Tarea</th><th>Cliente</th><th>Dirección</th>
      <th>Operador</th><th>Aparejador</th><th>Equipo</th><th>Cotización</th><th>Estado</th>
      <th>Día</th><th>Horas</th><th>Km/Hr Ini</th><th>Km/Hr Fin</th>
      <th>Comb Ini</th><th>Comb Fin</th><th>Urea Ini</th><th>Urea Fin</th><th>Observaciones</th>
    </tr></thead>
    <tbody>${filasHtml}</tbody>
  </table></body></html>`;
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `informe_proyectos_${obtenerFechaLocalYYYYMMDD()}.xls`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
// ==========================================
// ROL ADMINISTRADOR
// ==========================================
function renderMenuAdmin() {
  document.getElementById("grid-admin-menu")?.classList.remove("hidden");
  document.getElementById("subvista-admin-container")?.classList.add("hidden");
}
function volverMenuAdmin() {
  renderMenuAdmin();
}
function verSubVistaAdmin(tipo) {
  document.getElementById("grid-admin-menu").classList.add("hidden");
  const container = document.getElementById("subvista-admin-container");
  const body = document.getElementById("subvista-admin-body");
  container.classList.remove("hidden");
  const titulos = {
    usuarios: "Gestión de Usuarios",
    catalogos: "Operadores, Aparejadores y Equipos",
    informes: "Informes por Rol",
    backup: "Copia de Seguridad"
  };
  document.getElementById("subvista-admin-titulo").innerText = titulos[tipo] || "Administración";
  if (tipo === "usuarios") renderAdminUsuarios(body);
  if (tipo === "catalogos") renderAdminCatalogos(body);
  if (tipo === "informes") renderAdminInformes(body);
  if (tipo === "backup") renderAdminBackup(body);
}
function renderAdminUsuarios(container) {
  const users = getDBUsers();
  container.innerHTML = `
    <h3>Crear Usuario</h3>
    <form id="form-admin-crear-user"
      style="margin-bottom:18px; background:#f8fafc; padding:12px; border-radius:8px; border:1px solid #e2e8f0;">
      <div class="form-row">
        <div class="form-group" style="flex:1;">
          <label>Número de Teléfono *</label>
          <input type="tel" id="u-phone" required>
        </div>
        <div class="form-group" style="flex:1;">
          <label>PIN de Acceso (4 dígitos) *</label>
          <input type="password" id="u-pin" maxlength="4" required>
        </div>
      </div>
      <div class="form-group">
        <label>Nombre Completo *</label>
        <input type="text" id="u-name" required>
      </div>
      <div class="form-group">
        <label>Cargo del Empleado *</label>
        <input type="text" id="u-cargo" placeholder="Ejemplo: Operador de grúa" required>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1;">
          <label>Rol de Usuario *</label>
          <select id="u-role" required>
            <option value="operario">operario</option>
            <option value="operario_horas">operario_horas</option>
            <option value="proyectos">proyectos</option>
            <option value="contabilidad">contabilidad</option>
            <option value="redes">redes</option>
            <option value="capacitaciones">Gestor de Capacitaciones</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <div class="form-group" style="flex:1;">
          <label>Salario Base ($)</label>
          <input type="number" id="u-salary" value="1750905">
        </div>
      </div>
      <button type="submit" class="btn-primary" style="background:#27ae60;">
        Guardar Usuario
      </button>
    </form>
    <h3>Usuarios Creados (${users.length})</h3>
    <div class="stack">
      ${users.map((u, idx) => `
        <div class="open-item-card" style="flex-direction:column; align-items:stretch; gap:8px;">
          <div>
            <strong>${u.name}</strong> ·
            <span style="color:#040B5D; font-weight:700;">${u.role}</span>
            <br>
            <span class="muted">
              Cargo: ${u.cargo || "Pendiente por registrar"} |
              Tel: ${u.phone} |
              Salario: $${Number(u.salary || 0).toLocaleString("es-CO")}
            </span>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" class="btn-secondary-small" style="flex:1;" onclick="editarUsuarioAdmin(${idx})">Editar</button>
            <button type="button" class="btn-danger-small" style="flex:1;" onclick="eliminarUsuarioAdmin('${u.phone}')">Eliminar</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
  document.getElementById("form-admin-crear-user").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("u-phone").value.trim();
    const pin = document.getElementById("u-pin").value.trim();
    const name = document.getElementById("u-name").value.trim();
    const cargo = document.getElementById("u-cargo").value.trim();
    const role = document.getElementById("u-role").value;
    const salary = parseFloat(document.getElementById("u-salary").value) || 0;
    if (!/^\d{4}$/.test(pin)) {
      alert("El PIN debe tener exactamente 4 dígitos numéricos.");
      return;
    }
    if (!cargo) {
      alert("Debes registrar el cargo del empleado.");
      return;
    }
    const currentUsers = getDBUsers();
    if (currentUsers.some((u) => String(u.phone).trim() === phone)) {
      alert("Ese número de teléfono ya existe.");
      return;
    }
    currentUsers.push({ phone, pin, name, cargo, role, salary });
    saveDBUsers(currentUsers);
    alert("Usuario guardado correctamente.");
    renderAdminUsuarios(container);
  });
}
function editarUsuarioAdmin(index) {
  const users = getDBUsers();
  const u = users[index];
  if (!u) return;
  const nuevoNombre = prompt("Nombre completo:", u.name);
  if (nuevoNombre === null) return;
  const nuevoTel = prompt("Número de teléfono:", u.phone);
  if (nuevoTel === null) return;
  const nuevoPin = prompt("PIN de 4 dígitos:", u.pin);
  if (nuevoPin === null) return;
  const nuevoCargo = prompt("Cargo del empleado:", u.cargo || "");
  if (nuevoCargo === null) return;
  const nuevoRol = prompt(
    "Rol (operario, operario_horas, proyectos, contabilidad, redes, capacitaciones, admin):",
    u.role
  );
  if (nuevoRol === null) return;
  const nuevoSalario = prompt("Salario base:", String(u.salary || 0));
  if (nuevoSalario === null) return;
  if (!/^\d{4}$/.test(nuevoPin.trim())) {
    alert("El PIN debe tener exactamente 4 dígitos numéricos.");
    return;
  }
  if (!nuevoCargo.trim()) {
    alert("Debes registrar el cargo del empleado.");
    return;
  }
  const rolesPermitidos = [
    "operario",
    "operario_horas",
    "proyectos",
    "contabilidad",
    "redes",
    "capacitaciones",
    "admin",
    "administrador"
  ];
  const rolNormalizado = nuevoRol.trim().toLowerCase();
  if (!rolesPermitidos.includes(rolNormalizado)) {
    alert("El rol ingresado no es válido.");
    return;
  }
  const telefonoNormalizado = nuevoTel.trim();
  if (users.some((usuario, i) => i !== index && String(usuario.phone).trim() === telefonoNormalizado)) {
    alert("Ese número de teléfono ya está registrado.");
    return;
  }
  users[index] = {
    ...u,
    phone: telefonoNormalizado,
    pin: nuevoPin.trim(),
    name: nuevoNombre.trim(),
    cargo: nuevoCargo.trim(),
    role: rolNormalizado,
    salary: Number(nuevoSalario) || 0
  };
  saveDBUsers(users);
  alert("Usuario actualizado correctamente.");
  renderAdminUsuarios(document.getElementById("subvista-admin-body"));
}
function eliminarUsuarioAdmin(phone) {
  if (!confirm("¿Eliminar este usuario?")) return;
  const currentUsers = getDBUsers().filter((u) => String(u.phone) !== String(phone));
  saveDBUsers(currentUsers);
  renderAdminUsuarios(document.getElementById("subvista-admin-body"));
}
function renderAdminCatalogos(container) {
  const ops = getDBOperadores();
  const aps = getDBAparejadores();
  const vehs = getDBVehiculos();
  container.innerHTML = `
    <h3>Agregar Operador</h3>
    <div style="display:flex; gap:6px; margin-bottom:12px;">
      <input type="text" id="new-op-name" placeholder="Nombre del operador" style="flex:1;">
      <button type="button" class="btn-primary" onclick="agregarOperadorAdmin()" style="width:auto; padding:0 14px;">Agregar</button>
    </div>
    <h3>Agregar Aparejador</h3>
    <div style="display:flex; gap:6px; margin-bottom:12px;">
      <input type="text" id="new-ap-name" placeholder="Nombre del aparejador" style="flex:1;">
      <button type="button" class="btn-primary" onclick="agregarAparejadorAdmin()" style="width:auto; padding:0 14px;">Agregar</button>
    </div>
    <h3>Agregar Vehículo / Equipo</h3>
    <div class="stack" style="margin-bottom:14px; background:#f8fafc; padding:10px; border-radius:8px;">
      <input type="text" id="new-veh-etiqueta" placeholder="Etiqueta (ej: GRÚA # 99)">
      <input type="text" id="new-veh-categoria" placeholder="Categoría (ej: Grúa)">
      <input type="text" id="new-veh-modelo" placeholder="Modelo">
      <input type="text" id="new-veh-combustible" placeholder="Tipo de combustible (ej: Diésel)">
      <button type="button" class="btn-primary" onclick="agregarVehiculoAdmin()">Agregar Vehículo</button>
    </div>
    <h4>Operadores (${ops.length})</h4>
    <div class="stack" style="max-height:130px; overflow-y:auto; margin-bottom:12px;">
      ${ops.map((o, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:0.82rem;">
          <span>${o}</span>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn-secondary-small" onclick="editarOperadorAdmin(${i})">Editar</button>
            <button type="button" class="btn-danger-small" onclick="eliminarOperadorAdmin(${i})">✕</button>
          </div>
        </div>
      `).join("")}
    </div>
    <h4>Aparejadores (${aps.length})</h4>
    <div class="stack" style="max-height:130px; overflow-y:auto; margin-bottom:12px;">
      ${aps.map((a, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:0.82rem;">
          <span>${a}</span>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn-secondary-small" onclick="editarAparejadorAdmin(${i})">Editar</button>
            <button type="button" class="btn-danger-small" onclick="eliminarAparejadorAdmin(${i})">✕</button>
          </div>
        </div>
      `).join("")}
    </div>
    <h4>Vehículos / Equipos (${vehs.length})</h4>
    <div class="stack" style="max-height:160px; overflow-y:auto;">
      ${vehs.map((v, i) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:0.82rem;">
          <span><strong>${v.etiqueta}</strong> · ${v.combustible || ""}</span>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn-secondary-small" onclick="editarVehiculoAdmin(${i})">Editar</button>
            <button type="button" class="btn-danger-small" onclick="eliminarVehiculoAdmin(${i})">✕</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}
function agregarOperadorAdmin() {
  const name = document.getElementById("new-op-name")?.value.trim();
  if (!name) return;
  const ops = getDBOperadores();
  ops.push(name);
  localStorage.setItem("ayax_operadores_db", JSON.stringify(ops));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function editarOperadorAdmin(idx) {
  const ops = getDBOperadores();
  const nuevo = prompt("Editar nombre del operador:", ops[idx]);
  if (!nuevo || !nuevo.trim()) return;
  ops[idx] = nuevo.trim();
  localStorage.setItem("ayax_operadores_db", JSON.stringify(ops));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function eliminarOperadorAdmin(idx) {
  const ops = getDBOperadores().filter((_, i) => i !== idx);
  localStorage.setItem("ayax_operadores_db", JSON.stringify(ops));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function agregarAparejadorAdmin() {
  const name = document.getElementById("new-ap-name")?.value.trim();
  if (!name) return;
  const aps = getDBAparejadores();
  aps.push(name);
  localStorage.setItem("ayax_aparejadores_db", JSON.stringify(aps));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function editarAparejadorAdmin(idx) {
  const aps = getDBAparejadores();
  const nuevo = prompt("Editar nombre del aparejador:", aps[idx]);
  if (!nuevo || !nuevo.trim()) return;
  aps[idx] = nuevo.trim();
  localStorage.setItem("ayax_aparejadores_db", JSON.stringify(aps));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function eliminarAparejadorAdmin(idx) {
  const aps = getDBAparejadores().filter((_, i) => i !== idx);
  localStorage.setItem("ayax_aparejadores_db", JSON.stringify(aps));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function agregarVehiculoAdmin() {
  const etiqueta = document.getElementById("new-veh-etiqueta")?.value.trim();
  if (!etiqueta) return;
  const vehs = getDBVehiculos();
  vehs.push({
    etiqueta,
    categoria: document.getElementById("new-veh-categoria")?.value.trim() || "General",
    modelo: document.getElementById("new-veh-modelo")?.value.trim() || "",
    combustible: document.getElementById("new-veh-combustible")?.value.trim() || ""
  });
  localStorage.setItem("ayax_vehiculos_db", JSON.stringify(vehs));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function editarVehiculoAdmin(idx) {
  const vehs = getDBVehiculos();
  const v = vehs[idx];
  if (!v) return;
  const etiqueta = prompt("Etiqueta del vehículo:", v.etiqueta);
  if (etiqueta === null) return;
  const combustible = prompt("Tipo de combustible:", v.combustible || "");
  if (combustible === null) return;
  vehs[idx] = { ...v, etiqueta: etiqueta.trim() || v.etiqueta, combustible: combustible.trim() };
  localStorage.setItem("ayax_vehiculos_db", JSON.stringify(vehs));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function eliminarVehiculoAdmin(idx) {
  const vehs = getDBVehiculos().filter((_, i) => i !== idx);
  localStorage.setItem("ayax_vehiculos_db", JSON.stringify(vehs));
  renderAdminCatalogos(document.getElementById("subvista-admin-body"));
}
function renderAdminInformes(container) {
  container.innerHTML = `
    <div class="form-group">
      <label>Elegir Rol</label>
      <select id="admin-inf-rol" class="form-control">
        <option value="proyectos">proyectos (Tareas y Control de Operaciones)</option>
        <option value="contabilidad">contabilidad (Nómina y Recargos)</option>
        <option value="operario_horas">operario_horas (Jornadas Registradas)</option>
      </select>
    </div>
    <button type="button" class="btn-primary" onclick="exportarInformePorRolAdmin()" style="background:#27ae60;">Generar Informe del Rol</button>
  `;
}
function exportarInformePorRolAdmin() {
  const rol = document.getElementById("admin-inf-rol")?.value || "proyectos";
  if (rol === "contabilidad") {
    renderReporteContabilidad();
    exportarExcelContabilidad();
  } else {
    descargarExcelInformesProyectos();
  }
}
function renderAdminBackup(container) {
  container.innerHTML = `
    <p class="muted" style="margin-bottom:10px;">Descarga una copia de seguridad completa en formato JSON.</p>
    <button type="button" class="btn-primary" onclick="generarBackupJSON()" style="background:#ea580c;">Descargar Copia de Seguridad</button>
  `;
}
function generarBackupJSON() {
  const data = {
    users: getDBUsers(),
    tasks: JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]"),
    jornadas: JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]"),
    operadores: getDBOperadores(),
    aparejadores: getDBAparejadores(),
    vehiculos: getDBVehiculos(),
    fechaBackup: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `backup_ayax_${obtenerFechaLocalYYYYMMDD()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
// ==========================================
// FLUJO DE JORNADA, DÍAS REGISTRADOS E HISTORIAL (OPERARIO HORAS)
// ==========================================
function asegurarCampoDireccionCierre() {
  if (document.getElementById("jornada-direccion-fin")) return;
  const formCierre = document.getElementById("form-cierre-jornada");
  const horaFinEl = document.getElementById("jornada-hora-fin");
  if (!formCierre) return;
  const grupo = document.createElement("div");
  grupo.className = "form-group";
  grupo.id = "grupo-direccion-cierre";
  grupo.innerHTML = `
    <label for="jornada-direccion-fin">Dirección donde terminó la jornada *</label>
    <div style="display:flex; gap:6px;">
      <input type="text" id="jornada-direccion-fin" placeholder="Pulsa Buscar ubicación para obtener tu dirección GPS" style="flex:1; min-width:0;" required>
      <button type="button" onclick="buscarDireccionEnCampo('jornada-direccion-fin')" style="padding:0 10px; background:#040B5D; color:#fff; border:none; border-radius:6px; font-weight:700; cursor:pointer; white-space:nowrap;">Buscar ubicación</button>
    </div>
    <small class="muted" style="font-size:0.74rem;">Pulsa «Buscar ubicación» para tomar la ubicación GPS actual y convertirla en una dirección legible. También puedes escribir una dirección y buscarla.</small>
  `;
  const contenedorDestino = horaFinEl?.closest(".form-group") || horaFinEl?.parentElement;
  if (contenedorDestino && contenedorDestino.parentElement === formCierre) {
    contenedorDestino.insertAdjacentElement("afterend", grupo);
  } else {
    formCierre.prepend(grupo);
  }
}
function initEventListenersHoras() {
  asegurarCampoDireccionCierre();
  const acordeon = document.getElementById("acordeon-apertura-jornada");
  if (acordeon) {
    acordeon.addEventListener("toggle", () => {
      actualizarTituloAcordeonDia();
    });
  }
  const fotoInicioInput = document.getElementById("foto-inicio-file");
  if (fotoInicioInput) {
    fotoInicioInput.addEventListener("change", () => {
      const file = fotoInicioInput.files[0];
      if (!file) return;
      const horaAuto = horaActualHHMM();
      document.getElementById("jornada-hora-inicio").value = horaAuto;
      document.getElementById("hora-inicio-badge").innerText = `Hora asignada automáticamente: ${horaAuto}`;
      refrescarSelloInicioJornada();
    });
  }
  const fotoFinInput = document.getElementById("foto-fin-file");
  if (fotoFinInput) {
    fotoFinInput.addEventListener("change", () => {
      const file = fotoFinInput.files[0];
      if (!file) return;
      const horaAuto = horaActualHHMM();
      document.getElementById("jornada-hora-fin").value = horaAuto;
      document.getElementById("hora-fin-badge").innerText = `Hora asignada automáticamente: ${horaAuto}`;
      refrescarSelloFinJornada();
    });
  }
  const dirFinInput = document.getElementById("jornada-direccion-fin");
  if (dirFinInput) {
    dirFinInput.addEventListener("change", refrescarSelloFinJornada);
  }
  const formInicio = document.getElementById("form-inicio-jornada");
  if (formInicio) {
    formInicio.addEventListener("submit", (e) => {
      e.preventDefault();
      guardarAperturaJornada();
    });
  }
  const formCierre = document.getElementById("form-cierre-jornada");
  if (formCierre) {
    formCierre.addEventListener("submit", async (e) => {
      e.preventDefault();
      await guardarCierreJornada();
    });
  }
  const btnCamNov = document.getElementById("btn-camara-nov");
  if (btnCamNov) btnCamNov.addEventListener("click", () => document.getElementById("input-camara-nov").click());
  const btnGalNov = document.getElementById("btn-galeria-nov");
  if (btnGalNov) btnGalNov.addEventListener("click", () => document.getElementById("input-galeria-nov").click());
  const inCamNov = document.getElementById("input-camara-nov");
  if (inCamNov) {
    inCamNov.addEventListener("change", (e) => {
      if (e.target.files.length) procesarArchivosNovedad(e.target.files);
      e.target.value = "";
    });
  }
  const inGalNov = document.getElementById("input-galeria-nov");
  if (inGalNov) {
    inGalNov.addEventListener("change", (e) => {
      if (e.target.files.length) procesarArchivosNovedad(e.target.files);
      e.target.value = "";
    });
  }
}
function obtenerUltimaJornadaAbiertaUsuario() {
  const user = JSON.parse(localStorage.getItem("usuario_activo"));
  if (!user) return null;
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const abiertas = dbJornadas.filter((j) => j.estado === "abierta" && j.empleadoId === user.phone);
  if (ultimaJornadaAbiertaId) {
    const encontrada = abiertas.find((j) => j.id === ultimaJornadaAbiertaId);
    if (encontrada) return encontrada;
  }
  return abiertas.length ? abiertas[abiertas.length - 1] : null;
}
function actualizarTituloAcordeonDia() {
  const titulo = document.getElementById("titulo-acordeon-dia");
  const btnElim = document.getElementById("btn-eliminar-apertura-activa");
  if (!titulo) return;
  const abierta = obtenerUltimaJornadaAbiertaUsuario();
  titulo.innerText = abierta ? "1. Abrir Jornada de Trabajo (Jornada abierta)" : "1. Abrir Jornada de Trabajo";
  if (btnElim) btnElim.style.display = abierta ? "inline-block" : "none";
}
function eliminarJornadaActivaDesdeAcordeon() {
  const abierta = obtenerUltimaJornadaAbiertaUsuario();
  if (!abierta) {
    const formInicio = document.getElementById("form-inicio-jornada");
    if (formInicio) formInicio.reset();
    const fechaInput = document.getElementById("jornada-fecha");
    if (fechaInput) fechaInput.value = obtenerFechaLocalYYYYMMDD();
    const badge = document.getElementById("hora-inicio-badge");
    if (badge) badge.innerText = "";
    const canvas = document.getElementById("canvas-inicio-preview");
    if (canvas) {
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = 0;
      canvas.height = 0;
    }
    const acordeon = document.getElementById("acordeon-apertura-jornada");
    if (acordeon) acordeon.open = false;
    actualizarTituloAcordeonDia();
    return;
  }
  eliminarJornadaPorId(abierta.id);
}
function formatearDireccionLegible(addr = {}, displayName = "") {
  const via = addr.road || addr.pedestrian || addr.path || addr.street || addr.residential || "";
  const numero = addr.house_number ? ` #${addr.house_number}` : "";
  const barrio = addr.suburb || addr.neighbourhood || addr.quarter || addr.city_district || "";
  const ciudad = addr.city || addr.town || addr.village || addr.municipality || addr.county || "";
  const depto = addr.state || "";
  const partes = [via ? `${via}${numero}` : "", barrio, ciudad, depto, "Colombia"].filter(Boolean);
  const direccion = partes.join(", ");
  if (direccion) return direccion;
  if (displayName) return displayName.split(",").slice(0, 5).map((p) => p.trim()).filter(Boolean).join(", ");
  return "";
}

async function obtenerDireccionPorCoordenadas(latitude, longitude) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`;
  const resp = await fetch(url, { headers: { Accept: "application/json" } });
  if (!resp.ok) throw new Error("El servicio de direcciones no respondió.");
  const data = await resp.json();
  const direccion = formatearDireccionLegible(data.address || {}, data.display_name || "");
  if (!direccion || /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(direccion)) {
    throw new Error("El GPS obtuvo la ubicación, pero no fue posible identificar una dirección cercana.");
  }
  return direccion;
}

async function buscarDireccionEnCampo(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const texto = input.value.trim();
  // Si el campo está vacío, Buscar ubicación obtiene la posición GPS sin exigir que escriban una dirección.
  if (!texto) {
    await capturarGPSJornada(inputId);
    return;
  }
  if (input.dataset.gpsPending === "1") return;
  const anterior = texto;
  input.dataset.gpsPending = "1";
  input.value = "Buscando dirección...";
  try {
    const consulta = encodeURIComponent(/colombia|risaralda|pereira/i.test(texto) ? texto : `${texto}, Pereira, Risaralda, Colombia`);
    const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&q=${consulta}`, { headers: { Accept: "application/json" } });
    if (!resp.ok) throw new Error("No fue posible consultar el servicio de direcciones.");
    const resultados = await resp.json();
    if (!Array.isArray(resultados) || !resultados.length) throw new Error("No se encontró esa dirección. Verifica el texto o usa la ubicación GPS.");
    const direccion = formatearDireccionLegible(resultados[0].address || {}, resultados[0].display_name || "");
    if (!direccion) throw new Error("El servicio no devolvió una dirección legible.");
    input.value = direccion;
  } catch (error) {
    input.value = anterior;
    alert(error.message || "No fue posible buscar la dirección.");
  } finally {
    delete input.dataset.gpsPending;
    if (inputId === "jornada-direccion-fin") refrescarSelloFinJornada();
  }
}

async function capturarGPSJornada(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (!navigator.geolocation) {
    alert("Este dispositivo o navegador no permite obtener la ubicación GPS.");
    return;
  }
  if (input.dataset.gpsPending === "1") return;
  input.dataset.gpsPending = "1";
  input.value = "Consultando ubicación GPS...";
  try {
    const posicion = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      });
    });
    const { latitude, longitude, accuracy } = posicion.coords;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) throw new Error("El GPS no entregó coordenadas válidas.");
    const direccion = await obtenerDireccionPorCoordenadas(latitude, longitude);
    input.value = direccion;
    input.dataset.gpsAccuracy = String(Math.round(accuracy || 0));
  } catch (error) {
    input.value = "";
    let mensaje = error.message || "No fue posible obtener la ubicación GPS.";
    if (error.code === 1) mensaje = "Debes permitir el acceso a la ubicación en el navegador para buscar tu dirección.";
    else if (error.code === 2) mensaje = "No se pudo determinar tu ubicación. Activa el GPS e inténtalo nuevamente.";
    else if (error.code === 3) mensaje = "La búsqueda GPS tardó demasiado. Inténtalo nuevamente en un lugar con mejor señal.";
    alert(mensaje);
  } finally {
    delete input.dataset.gpsPending;
    if (inputId === "jornada-direccion-fin") refrescarSelloFinJornada();
  }
}
function estamparFotoJornada(file, canvasId, lineasTexto, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.getElementById(canvasId);
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const maxWidth = 800;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const fontSize = Math.max(18, Math.round(canvas.width * 0.032));
      const lineHeight = Math.round(fontSize * 1.35);
      const paddingY = Math.max(12, Math.round(fontSize * 0.65));
      const paddingX = Math.max(14, Math.round(fontSize * 0.75));
      const altoBanner = paddingY * 2 + lineasTexto.length * lineHeight;
      ctx.fillStyle = "rgba(4, 11, 93, 0.92)";
      ctx.fillRect(0, canvas.height - altoBanner, canvas.width, altoBanner);
      ctx.fillStyle = "#BF956E";
      ctx.fillRect(0, canvas.height - altoBanner, canvas.width, Math.max(4, Math.round(fontSize * 0.22)));
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.textBaseline = "top";
      lineasTexto.forEach((linea, idx) => {
        const yPos = canvas.height - altoBanner + paddingY + idx * lineHeight;
        ctx.fillText(linea, paddingX, yPos, canvas.width - paddingX * 2);
      });
      callback(canvas.toDataURL("image/jpeg", 0.65));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function refrescarSelloInicioJornada() {
  const file = document.getElementById("foto-inicio-file").files[0];
  if (!file) return;
  const cliente = document.getElementById("jornada-cliente").value.trim() || "Cliente General";
  const fecha = document.getElementById("jornada-fecha").value || "";
  const dir = document.getElementById("jornada-direccion").value.trim() || "Pereira";
  const hora = document.getElementById("jornada-hora-inicio").value || horaActualHHMM();
  estamparFotoJornada(file, "canvas-inicio-preview", [
    "AYAX GRÚAS · INICIO DE DÍA",
    `Cliente: ${cliente}`,
    `Fecha: ${formatearFechaDDMMAAAA(fecha)} | Hora: ${hora}`,
    `Ubicación: ${dir}`
  ], (url) => { fotoInicioStamped = url; });
}
function refrescarSelloFinJornada() {
  const file = document.getElementById("foto-fin-file").files[0];
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const jActiva = dbJornadas.find((j) => j.id === document.getElementById("cierre-jornada-id").value);
  if (!file || !jActiva) return;
  const horaFin = document.getElementById("jornada-hora-fin").value || horaActualHHMM();
  const dirFin = (document.getElementById("jornada-direccion-fin")?.value || "").trim() || jActiva.direccion;
  estamparFotoJornada(file, "canvas-fin-preview", [
    "AYAX GRÚAS · CIERRE DE DÍA",
    `Cliente: ${jActiva.cliente}`,
    `Fecha: ${formatearFechaDDMMAAAA(jActiva.fecha)} | Hora Fin: ${horaFin}`,
    `Ubicación Cierre: ${dirFin}`
  ], (url) => { fotoFinStamped = url; });
}
function guardarAperturaJornada() {
  const user = JSON.parse(localStorage.getItem("usuario_activo"));
  const fecha = document.getElementById("jornada-fecha").value.trim();
  const cliente = document.getElementById("jornada-cliente").value.trim();
  const direccionInput = document.getElementById("jornada-direccion");
  const direccion = direccionInput.value.trim();
  const horaInicio = document.getElementById("jornada-hora-inicio").value.trim() || horaActualHHMM();
  const fileInicio = document.getElementById("foto-inicio-file").files[0];
  if (!user || !fecha || !cliente || !direccion || direccionInput.dataset.gpsPending === "1" || /^(consultando|buscando)/i.test(direccion) || !fileInicio) {
    alert("Por favor obtén o busca una dirección válida de inicio, completa los campos obligatorios y adjunta la foto de inicio.");
    return;
  }
  const finalizarApertura = (imgDataUrl) => {
    const nuevaId = "jrn-" + Date.now();
    const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
    const nuevaJornada = {
      id: nuevaId,
      empleadoId: user.phone,
      empleadoNombre: user.name,
      salario: Number(user.salary) > 0 ? Number(user.salary) : SALARIO_BASE_DEFAULT,
      fecha,
      mesClave: obtenerClaveMes(fecha),
      cliente,
      direccion,
      direccionFin: null,
      horaInicio,
      fotoInicio: imgDataUrl,
      estado: "abierta",
      horaFin: null,
      fotoFin: null,
      almuerzoMin: 0,
      observaciones: "",
      fotosNovedades: [],
      calculo: null
    };
    dbJornadas.push(nuevaJornada);
    localStorage.setItem("ayax_jornadas_db", JSON.stringify(dbJornadas));
    guardarJornadaEnNube(nuevaJornada);
    ultimaJornadaAbiertaId = nuevaId;
    fotoInicioStamped = "";
    document.getElementById("form-inicio-jornada").reset();
    document.getElementById("jornada-fecha").value = obtenerFechaLocalYYYYMMDD();
    document.getElementById("hora-inicio-badge").innerText = "";
    const canvas = document.getElementById("canvas-inicio-preview");
    if (canvas) {
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = 0;
      canvas.height = 0;
    }
    const acordeon = document.getElementById("acordeon-apertura-jornada");
    if (acordeon) acordeon.open = false;
    renderVistaJornada();
  };
  if (fotoInicioStamped) {
    finalizarApertura(fotoInicioStamped);
  } else {
    estamparFotoJornada(
      fileInicio,
      "canvas-inicio-preview",
      [
        "AYAX GRÚAS · INICIO DE DÍA",
        `Cliente: ${cliente}`,
        `Fecha: ${formatearFechaDDMMAAAA(fecha)} | Hora: ${horaInicio}`,
        `Ubicación: ${direccion}`
      ],
      finalizarApertura
    );
  }
}
function renderVistaJornada() {
  asegurarCampoDireccionCierre();
  actualizarTituloAcordeonDia();
  renderJornadasAbiertas();
}
function renderJornadasAbiertas() {
  const user = JSON.parse(localStorage.getItem("usuario_activo"));
  const cont = document.getElementById("lista-jornadas-abiertas");
  if (!cont || !user) return;
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const abiertas = dbJornadas.filter((j) => j.estado === "abierta" && j.empleadoId === user.phone);
  if (!abiertas.length) {
    cont.innerHTML = `<p class="empty-msg">No tienes jornadas abiertas pendientes de cierre.</p>`;
    return;
  }
  cont.innerHTML = abiertas.map((j) => `
    <div class="open-item-card">
      <div>
        <strong>${j.cliente}</strong><br>
        <span class="muted">${formatearFechaDDMMAAAA(j.fecha)} · Entrada: ${j.horaInicio}</span><br>
        <span class="muted" style="font-size: 0.75rem;">📍 ${j.direccion}</span>
      </div>
      <div style="display: flex; gap: 6px; align-items: center;">
        <button type="button" class="btn-primary" style="background-color: #ea580c; padding: 8px 12px; font-size: 0.8rem;" onclick="abrirCierreJornada('${j.id}')">Completar / Cerrar</button>
        <button type="button" title="Eliminar" onclick="eliminarJornadaPorId('${j.id}')" style="background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; border-radius: 6px; padding: 6px 10px; font-weight: 700; cursor: pointer;">✕</button>
      </div>
    </div>
  `).join("");
}
function abrirCierreJornada(id) {
  asegurarCampoDireccionCierre();
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const j = dbJornadas.find((item) => item.id === id);
  if (!j) return;
  fotoFinStamped = "";
  fotosNovedadesStamped = [];
  document.getElementById("cierre-jornada-id").value = j.id;
  document.getElementById("cierre-resumen-txt").innerText = `${j.cliente} | Fecha: ${formatearFechaDDMMAAAA(j.fecha)} | Entrada: ${j.horaInicio}`;
  const dirFinInput = document.getElementById("jornada-direccion-fin");
  if (dirFinInput) dirFinInput.value = j.direccionFin || j.direccion || "";
  document.getElementById("foto-fin-file").value = "";
  document.getElementById("jornada-hora-fin").value = "";
  document.getElementById("hora-fin-badge").innerText = "";
  const almuerzoInput = document.getElementById("jornada-almuerzo-min");
  if (almuerzoInput) almuerzoInput.value = "0";
  document.getElementById("jornada-observaciones").value = "";
  document.getElementById("galeria-novedades-thumbs").innerHTML = "";
  const canvas = document.getElementById("canvas-fin-preview");
  if (canvas) {
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    canvas.width = 0;
    canvas.height = 0;
  }
  document.getElementById("panel-cierre-jornada").classList.remove("hidden");
  document.getElementById("panel-cierre-jornada").scrollIntoView({ behavior: "smooth" });
}
function cancelarCierreJornada() {
  document.getElementById("panel-cierre-jornada").classList.add("hidden");
}
function procesarArchivosNovedad(fileList) {
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const j = dbJornadas.find((item) => item.id === document.getElementById("cierre-jornada-id").value);
  const cliente = j ? j.cliente : "Novedad";
  const fecha = j ? formatearFechaDDMMAAAA(j.fecha) : formatearFechaDDMMAAAA(obtenerFechaLocalYYYYMMDD());
  const hora = horaActualHHMM();
  Array.from(fileList).forEach((file) => {
    estamparFotoJornada(file, "canvas-fin-preview", [`AYAX NOVEDAD · ${cliente}`, `Fecha: ${fecha} | Hora: ${hora}`], (url) => {
      fotosNovedadesStamped.push({ id: "nov-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6), url });
      renderThumbsNovedades();
    });
  });
}
function renderThumbsNovedades() {
  const cont = document.getElementById("galeria-novedades-thumbs");
  if (!cont) return;
  cont.innerHTML = fotosNovedadesStamped.map((f) => `
    <div class="thumb-item">
      <button type="button" class="btn-remove-thumb" onclick="quitarThumbNovedad('${f.id}')">✕</button>
      <img src="${f.url}" alt="Evidencia">
    </div>
  `).join("");
}
function quitarThumbNovedad(fotoId) {
  fotosNovedadesStamped = fotosNovedadesStamped.filter((f) => f.id !== fotoId);
  renderThumbsNovedades();
}
async function guardarCierreJornada() {
  const form = document.getElementById("form-cierre-jornada");
  const boton = form?.querySelector('button[type="submit"]');

  if (cierreJornadaEnProceso) return;
  cierreJornadaEnProceso = true;

  const textoOriginalBoton = boton?.textContent || "Cerrar Día y Calcular";
  if (boton) {
    boton.disabled = true;
    boton.textContent = "Guardando jornada...";
  }

  try {
    asegurarCampoDireccionCierre();

    const id = String(document.getElementById("cierre-jornada-id")?.value || "").trim();
    const horaFin = String(document.getElementById("jornada-hora-fin")?.value || "").trim() || horaActualHHMM();
    const dirFinInput = document.getElementById("jornada-direccion-fin");
    const fileFin = document.getElementById("foto-fin-file")?.files?.[0];

    if (!id) {
      alert("No se encontró la jornada que deseas cerrar. La apertura se conserva.");
      return;
    }

    if (!fileFin && !fotoFinStamped) {
      alert("Debes adjuntar la foto de finalización.");
      return;
    }

    const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
    const idx = dbJornadas.findIndex((j) => String(j.id) === id);

    if (idx === -1) {
      alert("No se encontró la apertura guardada. No se eliminó ningún registro.");
      return;
    }

    if (dbJornadas[idx].estado === "cerrada") {
      alert("Esta jornada ya aparece cerrada. No se volverá a procesar.");
      renderVistaJornada();
      return;
    }

    const direccionFin = String(dirFinInput?.value || "").trim();
    if (!direccionFin || dirFinInput?.dataset.gpsPending === "1" || /^(consultando|buscando)/i.test(direccionFin)) {
      alert("Debes buscar y confirmar la dirección GPS donde terminó la jornada. No se utilizará automáticamente la dirección de inicio.");
      return;
    }

    const obtenerImagenFinStamped = () => new Promise((resolve, reject) => {
      if (fotoFinStamped) {
        resolve(fotoFinStamped);
        return;
      }

      if (!fileFin) {
        reject(new Error("Falta la fotografía de finalización."));
        return;
      }

      const temporizador = setTimeout(
        () => reject(new Error("La fotografía tardó demasiado en procesarse. Intenta nuevamente.")),
        30000
      );

      try {
        const jActiva = dbJornadas[idx];
        estamparFotoJornada(
          fileFin,
          "canvas-fin-preview",
          [
            "AYAX GRÚAS · CIERRE DE DÍA",
            `Cliente: ${jActiva.cliente}`,
            `Fecha: ${formatearFechaDDMMAAAA(jActiva.fecha)} | Hora Fin: ${horaFin}`,
            `Ubicación Cierre: ${direccionFin}`
          ],
          (url) => {
            clearTimeout(temporizador);
            if (url) resolve(url);
            else reject(new Error("No fue posible procesar la fotografía."));
          }
        );
      } catch (error) {
        clearTimeout(temporizador);
        reject(error);
      }
    });

    const imgFinUrl = await obtenerImagenFinStamped();
    if (!imgFinUrl) throw new Error("No se pudo obtener la fotografía de cierre.");

    const almuerzoRaw = parseFloat(document.getElementById("jornada-almuerzo-min")?.value ?? "0");
    const almuerzoMin = Number.isFinite(almuerzoRaw) && almuerzoRaw > 0 ? almuerzoRaw : 0;

    // Se vuelve a leer la base justo antes de guardar para no trabajar sobre una copia vieja.
    const dbActual = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
    const idxActual = dbActual.findIndex((j) => String(j.id) === id);

    if (idxActual === -1) {
      alert("La apertura ya no está disponible en el almacenamiento local. No se modificó ningún otro registro.");
      return;
    }

    const jornadaActual = dbActual[idxActual];
    if (jornadaActual.estado === "cerrada") {
      alert("Esta jornada ya fue cerrada desde otra sesión o intento.");
      renderVistaJornada();
      return;
    }

    const jornadaCerrada = {
      ...jornadaActual,
      horaFin,
      direccionFin,
      fotoFin: imgFinUrl,
      almuerzoMin,
      observaciones: document.getElementById("jornada-observaciones")?.value.trim() || "",
      fotosNovedades: fotosNovedadesStamped.map((f) => f.url),
      mesClave: obtenerClaveMes(jornadaActual.fecha),
      estado: "cerrada",
      calculo: calcularJornadaLaboral(
        jornadaActual.fecha,
        jornadaActual.horaInicio,
        horaFin,
        almuerzoMin,
        jornadaActual.salario
      ),
      fechaCierreLocal: new Date().toISOString()
    };

    dbActual[idxActual] = jornadaCerrada;
    recalcularCalculosJornadas(dbActual);

    // PUNTO CRÍTICO: primero se confirma el cierre en el dispositivo.
    // La apertura nunca se borra si falla Drive, Neon o la conexión.
    localStorage.setItem("ayax_jornadas_db", JSON.stringify(dbActual));
    marcarJornadaPendienteSync(id);

    if (ultimaJornadaAbiertaId === id) ultimaJornadaAbiertaId = null;

    fotoFinStamped = "";
    document.getElementById("panel-cierre-jornada")?.classList.add("hidden");
    form?.reset();
    fotosNovedadesStamped = [];
    renderThumbsNovedades();
    renderVistaJornada();
    switchTab("diasRegistrados");

    // La sincronización se ejecuta en segundo plano. No bloquea el cierre
    // ni puede revertir la jornada cerrada con una apertura antigua.
    guardarJornadaEnNube(jornadaCerrada).catch((error) => {
      console.warn("El cierre quedó guardado localmente; sincronización pendiente:", error);
    });

    alert("Jornada cerrada y cálculo guardado en este dispositivo. El envío a Contabilidad se sincronizará automáticamente.");
  } catch (error) {
    console.error("Error al cerrar la jornada:", error);
    alert(
      "No fue posible completar el cierre. La apertura se conserva y puedes intentarlo nuevamente.\n\nDetalle: " +
      (error?.message || "Error inesperado")
    );
  } finally {
    cierreJornadaEnProceso = false;
    if (boton) {
      boton.disabled = false;
      boton.textContent = textoOriginalBoton;
    }
  }
}
function renderTarjetaDiaCerrado(j) {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  const ocultarDinero = esUsuarioOperarioHoras(usuarioActivo);
  const c = normalizarCalculoJornada(j, j.calculo || {});
  const fechaBonita = formatearFechaDDMMAAAA(j.fecha);
  const fotoInicioUrl = normalizarUrlMedia(j.fotoInicio);
  const fotoFinUrl = normalizarUrlMedia(j.fotoFin);
  const tieneInicio = esUrlImagenValida(fotoInicioUrl);
  const tieneFin = esUrlImagenValida(fotoFinUrl);
  const dirCierre = j.direccionFin || j.direccion || "No registrada";
  const fotosHtml = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px;">
      ${tieneInicio ? `<div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 4px; background: #fff;"><div style="font-size: 0.72rem; font-weight: 700; color: #040B5D; margin-bottom: 4px;">Foto Inicio</div><img src="${fotoInicioUrl}" alt="Inicio" style="width: 100%; height: auto; border-radius: 4px; display: block;"></div>` : ""}
      ${tieneFin ? `<div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 4px; background: #fff;"><div style="font-size: 0.72rem; font-weight: 700; color: #c2410c; margin-bottom: 4px;">Foto Cierre</div><img src="${fotoFinUrl}" alt="Cierre" style="width: 100%; height: auto; border-radius: 4px; display: block;"></div>` : ""}
    </div>
  `;
  const resumenHorasHtml = ocultarDinero
    ? `<strong>Horas netas:</strong> ${c.horasNetas ?? 0} h ·
       <strong>H. Extras:</strong> ${c.totalHorasExtras ?? 0} h ·
       <strong>Recargos:</strong> ${c.totalHorasRecargos ?? 0} h`
    : `<strong>Horas netas:</strong> ${c.horasNetas ?? 0} h ·
       <strong>Total H. Extras:</strong> ${c.totalHorasExtras ?? 0} h ·
       <strong>Total Recargos:</strong> ${c.totalHorasRecargos ?? 0} h ·
       <strong>A Pagar:</strong> $${(c.valorPagar ?? 0).toLocaleString("es-CO")}`;
  return `
    <details class="card" style="margin-bottom: 8px; padding: 10px 12px; border-left: 4px solid #27ae60;">
      <summary style="cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
        <div>
          <strong style="color: #040B5D;">Día: ${fechaBonita}</strong>
          <span class="muted" style="font-size: 0.8rem;"> · ${j.cliente} · ${c.horasNetas ?? 0} h</span>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="flecha-acordeon" style="font-size: 0.85rem; color: #040B5D;">▾</span>
          <button type="button" title="Eliminar registro" onclick="event.preventDefault(); event.stopPropagation(); eliminarJornadaPorId('${j.id}');" style="background: #fee2e2; color: #b91c1c; border: 1px solid #fecaca; border-radius: 6px; padding: 3px 9px; font-weight: 700; cursor: pointer;">✕</button>
        </div>
      </summary>
      <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 0.8rem;">
        <p style="margin-bottom: 4px;"><strong>Fecha:</strong> ${fechaBonita}</p>
        <p style="margin-bottom: 4px;"><strong>Cliente:</strong> ${j.cliente}</p>
        <p style="margin-bottom: 4px;"><strong>Ubicación Inicio:</strong> ${j.direccion}</p>
        <p style="margin-bottom: 4px;"><strong>Ubicación Cierre:</strong> ${dirCierre}</p>
        <p style="margin-bottom: 4px;"><strong>Horario:</strong> ${j.horaInicio} a ${j.horaFin} · <strong>Almuerzo/Descanso:</strong> ${j.almuerzoMin ?? 0} min</p>
        <p style="margin-bottom: 6px;"><strong>Observaciones:</strong> ${j.observaciones || "Ninguna"}</p>
        <div style="background: #f8fafc; padding: 8px; border-radius: 6px; margin-bottom: 6px;">
          ${resumenHorasHtml}
        </div>
        ${fotosHtml}
      </div>
    </details>
  `;
}
function renderListaDiasRegistrados() {
  const user = JSON.parse(localStorage.getItem("usuario_activo"));
  const cont = document.getElementById("lista-dias-registrados-mes");
  if (!cont || !user) return;
  const mesActual = obtenerClaveMes(obtenerFechaLocalYYYYMMDD());
  const titulo = document.getElementById("titulo-pestana-dias");
  if (titulo) {
    titulo.innerText = `Días Registrados (${formatearNombreMes(mesActual)})`;
  }
  const fechaFiltro = document.getElementById("filtro-fecha-dias-registrados")?.value || "";
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const diasMes = dbJornadas
    .filter((j) => j.estado === "cerrada" && j.empleadoId === user.phone && (j.mesClave || obtenerClaveMes(j.fecha)) === mesActual)
    .filter((j) => !fechaFiltro || j.fecha === fechaFiltro)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
  if (!diasMes.length) {
    cont.innerHTML = `<p class="empty-msg">${fechaFiltro ? "No hay registros para esa fecha." : "No hay días cerrados registrados en este mes."}</p>`;
    return;
  }
  cont.innerHTML = diasMes.map(renderTarjetaDiaCerrado).join("");
}
function renderCarpetasHistorial() {
  const user = JSON.parse(localStorage.getItem("usuario_activo"));
  const cont = document.getElementById("carpetas-historial-meses");
  if (!cont || !user) return;
  const ocultarDinero = esUsuarioOperarioHoras(user);
  const fechaFiltro = document.getElementById("filtro-fecha-historial")?.value || "";
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const cerradas = dbJornadas
    .filter((j) => j.estado === "cerrada" && j.empleadoId === user.phone)
    .filter((j) => !fechaFiltro || j.fecha === fechaFiltro)
    .sort((a, b) => b.fecha.localeCompare(a.fecha));
  if (!cerradas.length) {
    cont.innerHTML = `<p class="empty-msg">${fechaFiltro ? "No hay registros en el historial para esa fecha." : "Aún no hay carpetas mensuales en el historial."}</p>`;
    return;
  }
  const gruposPorMes = {};
  cerradas.forEach((j) => {
    const clave = j.mesClave || obtenerClaveMes(j.fecha);
    if (!gruposPorMes[clave]) gruposPorMes[clave] = [];
    gruposPorMes[clave].push(j);
  });
  const mesesOrdenados = Object.keys(gruposPorMes).sort((a, b) => b.localeCompare(a));
  cont.innerHTML = mesesOrdenados.map((clave) => {
    const lista = gruposPorMes[clave];
    const totalHorasNetas = lista.reduce((acc, item) => {
      const calcNorm = normalizarCalculoJornada(item, item.calculo);
      return acc + (calcNorm.horasNetas || 0);
    }, 0);
    const totalHoras = lista.reduce((acc, item) => {
      const calcNorm = normalizarCalculoJornada(item, item.calculo);
      return acc + (calcNorm.totalHorasConceptos || 0);
    }, 0);
    const totalValor = lista.reduce((acc, item) => {
      const calcNorm = normalizarCalculoJornada(item, item.calculo);
      return acc + (calcNorm.valorPagar || 0);
    }, 0);
    const badgeResumen = ocultarDinero
      ? `<span style="font-size: 0.8rem; color: #040B5D;">${totalHorasNetas.toFixed(2)}h netas · ${totalHoras.toFixed(2)}h ext/rec</span>`
      : `<span style="font-size: 0.8rem; color: #27ae60;">$${totalValor.toLocaleString("es-CO")} · ${totalHoras.toFixed(2)}h</span>`;
    const debeAbrirCarpeta = Boolean(fechaFiltro);
    return `
      <details class="card" ${debeAbrirCarpeta ? "open" : ""} style="margin-bottom: 10px; border: 1px solid #cbd5e1;">
        <summary style="cursor: pointer; font-weight: 700; color: #040B5D; list-style: none; display: flex; justify-content: space-between; align-items: center;">
          <span>📁 ${formatearNombreMes(clave)} (${lista.length} día${lista.length === 1 ? "" : "s"}) <span class="flecha-acordeon">▾</span></span>
          ${badgeResumen}
        </summary>
        <div class="stack" style="margin-top: 10px;">
          ${lista.map(renderTarjetaDiaCerrado).join("")}
        </div>
      </details>
    `;
  }).join("");
}
function limpiarFiltroCalendario(inputId, fnRenderName) {
  const input = document.getElementById(inputId);
  if (input) input.value = "";
  if (typeof window[fnRenderName] === "function") {
    window[fnRenderName]();
  }
}
async function eliminarJornadaPorId(id) {
  if (!confirm("¿Deseas eliminar este registro?")) return;
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const filtradas = dbJornadas.filter((j) => String(j.id) !== String(id));
  localStorage.setItem("ayax_jornadas_db", JSON.stringify(filtradas));
  desmarcarJornadaPendienteSync(id);
  if (ultimaJornadaAbiertaId === id) {
    ultimaJornadaAbiertaId = null;
  }
  if (document.getElementById("cierre-jornada-id")?.value === id) {
    cancelarCierreJornada();
  }
  if (navigator.onLine) {
    try {
      await fetch(`/api/jornadas?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    } catch (err) {
      console.warn("No se pudo eliminar remotamente en /api/jornadas:", err);
    }
  }
  renderVistaJornada();
  renderListaDiasRegistrados();
  renderCarpetasHistorial();
  renderReporteContabilidad();
}
// ==========================================
// CÁLCULO DE EXTRAS Y RECARGOS (COLOMBIA — 42h/SEM: L-J 8.5h, V 8h)
// ==========================================
function normalizarCalculoJornada(jornada, calculoRaw) {
  const base = calculoRaw || {};
  const mismaHora = Boolean(
    jornada &&
    jornada.horaInicio &&
    jornada.horaFin &&
    String(jornada.horaInicio).trim() === String(jornada.horaFin).trim()
  );
  if (mismaHora) {
    return {
      ...base,
      heDiurna: 0,
      heNocturna: 0,
      recNocturno: 0,
      recDominical: 0,
      recNoctDom: 0,
      hedDominical: 0,
      henDominical: 0,
      totalHorasExtras: 0,
      totalHorasRecargos: 0,
      totalHorasConceptos: 0,
      valorPagar: 0
    };
  }
  const extras = Number(base.totalHorasExtras ?? 0);
  const recargos = Number(base.totalHorasRecargos ?? 0);
  return {
    ...base,
    totalHorasExtras: extras,
    totalHorasRecargos: recargos,
    totalHorasConceptos: Number((extras + recargos).toFixed(2))
  };
}
function obtenerInicioSemanaLaboral(fechaStr) {
  const [y, m, d] = String(fechaStr || "").slice(0, 10).split("-").map(Number);
  const fecha = new Date(y, (m || 1) - 1, d || 1);
  const dia = fecha.getDay();
  fecha.setDate(fecha.getDate() - (dia === 0 ? 6 : dia - 1));
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
}

/**
 * Distribución ordinaria configurada para AYAX:
 * lunes a jueves: 8.5 h; viernes: 8 h; sábado y domingo: descanso (0 h programadas).
 * El sábado no tiene jornada ordinaria programada: el trabajo registrado allí
 * se clasifica como suplementario. Domingo y festivos se liquidan como descanso
 * obligatorio/festivo. La semana ordinaria no puede superar 42 h.
 * horasOrdinariasPreviasSemana permite clasificar cada turno según el acumulado
 * de jornadas cerradas anteriores del mismo trabajador y semana.
 */
function obtenerJornadaBaseAyax(fechaStr) {
  const [y, m, d] = String(fechaStr || '').slice(0, 10).split('-').map(Number);
  const fecha = new Date(y, (m || 1) - 1, d || 1);
  switch (fecha.getDay()) {
    case 1:
    case 2:
    case 3:
    case 4: return 8.5;
    case 5: return 8;
    default: return 0; // sábado y domingo: descanso programado
  }
}
function calcularJornadaLaboral(
  fechaStr,
  horaInicioStr,
  horaFinStr,
  almuerzoMinutos,
  salarioMensual,
  horasOrdinariasPreviasSemana = 0
) {
  const [y, m, d] = String(fechaStr || "").slice(0, 10).split("-").map(Number);
  const [hI, minI] = String(horaInicioStr || "00:00").split(":").map(Number);
  const [hF, minF] = String(horaFinStr || "00:00").split(":").map(Number);
  const inicio = new Date(y, (m || 1) - 1, d || 1, hI || 0, minI || 0, 0);
  const fin = new Date(y, (m || 1) - 1, d || 1, hF || 0, minF || 0, 0);
  if (fin < inicio) fin.setDate(fin.getDate() + 1);

  const totalMinutos = Math.max(0, Math.round((fin - inicio) / 60000));
  const descansoRaw = Number(almuerzoMinutos);
  const descansoMinutos = Number.isFinite(descansoRaw) && descansoRaw > 0
    ? Math.min(totalMinutos, Math.round(descansoRaw)) : 0;
  const minutosEfectivos = Math.max(0, totalMinutos - descansoMinutos);
  const horasNetas = minutosEfectivos / 60;
  const festivosSet = typeof FESTIVOS_COLOMBIA !== "undefined" && FESTIVOS_COLOMBIA
    ? FESTIVOS_COLOMBIA : new Set();

  let heDiurna = 0;
  let heNocturna = 0;
  let recNocturno = 0;
  let recDominical = 0;
  let recNoctDom = 0;
  let hedDominical = 0;
  let henDominical = 0;
  let horasOrdinariasSemana = 0;
  let horasLaboradasDia = 0;
  let fechaDiaActual = null;
  let minutosProcesados = 0;
  let cursor = new Date(inicio);
  let horasSemana = Math.max(0, Number(horasOrdinariasPreviasSemana) || 0);
  const diaInicio = inicio.getDay();
  const fechaInicio = `${inicio.getFullYear()}-${String(inicio.getMonth() + 1).padStart(2, "0")}-${String(inicio.getDate()).padStart(2, "0")}`;
  const jornadaOrdinariaDia = festivosSet.has(fechaInicio) ? 0 : obtenerJornadaBaseAyax(fechaInicio);

  // El almuerzo se descuenta del final del turno, tal como lo registra hoy la app.
  while (cursor < fin && minutosProcesados < minutosEfectivos) {
    const siguiente = new Date(Math.min(cursor.getTime() + 60000, fin.getTime()));
    const horas = (siguiente - cursor) / 3600000;
    const fechaCursor = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
    if (fechaDiaActual !== fechaCursor) {
      fechaDiaActual = fechaCursor;
      horasLaboradasDia = 0;
    }
    const diaSemana = cursor.getDay();
    const esDescansoOFestivo = diaSemana === 0 || festivosSet.has(fechaCursor);
    const horaDecimal = cursor.getHours() + cursor.getMinutes() / 60;
    const esNocturna = horaDecimal >= 19 || horaDecimal < 6;
    const baseDia = festivosSet.has(fechaCursor) ? 0 : obtenerJornadaBaseAyax(fechaCursor);
    const superaLimiteDiario = horasLaboradasDia >= baseDia - 1e-9;

    if (esDescansoOFestivo) {
      // Toda hora en domingo/festivo conserva su recargo; si la semana ya
      // completó 42 h ordinarias, también se marca el componente de hora extra.
      if (esNocturna) recNoctDom += horas;
      else recDominical += horas;
      if (horasSemana >= 42 - 1e-9) {
        if (esNocturna) henDominical += horas;
        else hedDominical += horas;
      }
    } else if (superaLimiteDiario || horasSemana >= 42 - 1e-9) {
      // Incluye el sábado, que no tiene horas ordinarias programadas en AYAX.
      if (esNocturna) heNocturna += horas;
      else heDiurna += horas;
    } else {
      if (esNocturna) recNocturno += horas;
      horasOrdinariasSemana += horas;
      horasSemana += horas;
    }

    horasLaboradasDia += horas;
    minutosProcesados += (siguiente - cursor) / 60000;
    cursor = siguiente;
  }

  const divisor = typeof DIVISOR_MENSUAL === "number" && DIVISOR_MENSUAL > 0 ? DIVISOR_MENSUAL : 210;
  const salarioBase = Number(salarioMensual) > 0 ? Number(salarioMensual) : SALARIO_BASE_DEFAULT;
  const valorHoraOrd = salarioBase / divisor;
  // En 2026 el recargo por trabajo en día de descanso obligatorio/festivo es 90%.
  // Para liquidar el valor adicional a la mensualidad: hora trabajada + recargo
  // del descanso (1.90); en franja nocturna se suma también el 35% (2.25).
  // Si además es extra, se adiciona el componente extra diurno (0.25) o nocturno
  // (0.40), sin volver a duplicar el recargo dominical ni el nocturno.
  const valorExtrasYRecargos =
    heDiurna * valorHoraOrd * 1.25 +
    heNocturna * valorHoraOrd * 1.75 +
    recNocturno * valorHoraOrd * 0.35 +
    recDominical * valorHoraOrd * 1.90 +
    recNoctDom * valorHoraOrd * 2.25 +
    hedDominical * valorHoraOrd * 0.25 +
    henDominical * valorHoraOrd * 0.40;

  const totalHorasExtras = Number((heDiurna + heNocturna + hedDominical + henDominical).toFixed(2));
  const totalHorasRecargos = Number((recNocturno + recDominical + recNoctDom).toFixed(2));
  const totalHorasConceptos = Number((totalHorasExtras + totalHorasRecargos).toFixed(2));

  return {
    esDomingoOFestivo: diaInicio === 0 || festivosSet.has(String(fechaStr).slice(0, 10)),
    jornadaOrdinariaDia,
    limiteDiarioFlexible: 9,
    limiteSemanalOrdinario: 42,
    horasOrdinariasPreviasSemana: Number((Math.max(0, Number(horasOrdinariasPreviasSemana) || 0)).toFixed(2)),
    horasOrdinariasSemana: Number(horasOrdinariasSemana.toFixed(2)),
    descansoMinutos,
    horasNetas: Number(horasNetas.toFixed(2)),
    heDiurna: Number(heDiurna.toFixed(2)),
    heNocturna: Number(heNocturna.toFixed(2)),
    recNocturno: Number(recNocturno.toFixed(2)),
    recDominical: Number(recDominical.toFixed(2)),
    recNoctDom: Number(recNoctDom.toFixed(2)),
    hedDominical: Number(hedDominical.toFixed(2)),
    henDominical: Number(henDominical.toFixed(2)),
    totalHorasExtras,
    totalHorasRecargos,
    totalHorasConceptos,
    valorPagar: Math.round(valorExtrasYRecargos)
  };
}

/** Recalcula todas las jornadas cerradas por empleado y semana. */
function recalcularCalculosJornadas(dbJornadas) {
  if (!Array.isArray(dbJornadas)) return dbJornadas;
  const grupos = new Map();
  dbJornadas.forEach((j) => {
    if (!j || j.estado !== "cerrada" || !j.fecha || !j.horaInicio || !j.horaFin) return;
    const empleado = String(j.empleadoId || "sin-empleado");
    const semana = obtenerInicioSemanaLaboral(j.fecha);
    const clave = `${empleado}|${semana}`;
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(j);
  });

  grupos.forEach((jornadas) => {
    jornadas.sort((a, b) => {
      const fechaHoraA = `${a.fecha}T${a.horaInicio || "00:00"}`;
      const fechaHoraB = `${b.fecha}T${b.horaInicio || "00:00"}`;
      return fechaHoraA.localeCompare(fechaHoraB) || String(a.id).localeCompare(String(b.id));
    });
    let acumuladoOrdinario = 0;
    jornadas.forEach((j) => {
      const almuerzo = Number(j.almuerzoMin ?? j.almuerzo_min ?? j.calculo?.descansoMinutos ?? 0) || 0;
      const salario = Number(j.salario) > 0 ? Number(j.salario) : SALARIO_BASE_DEFAULT;
      const calculo = calcularJornadaLaboral(
        String(j.fecha).slice(0, 10), j.horaInicio, j.horaFin, almuerzo, salario, acumuladoOrdinario
      );
      j.calculo = calculo;
      acumuladoOrdinario += Number(calculo.horasOrdinariasSemana || 0);
    });
  });
  return dbJornadas;
}

// ==========================================
// MÓDULO CONTABILIDAD (REPORTE DE HORARIOS CUMPLIDOS Y NÓMINA)
// ==========================================
function renderReporteContabilidad() {
  const selEmp = document.getElementById("filtro-emp-conta");
  if (selEmp && selEmp.options.length === 0) {
    selEmp.innerHTML = `<option value="todos">Todos los empleados</option>` +
      getDBUsers().filter((o) => o.role === "operario_horas").map((o) => `<option value="${o.phone}">${o.name}</option>`).join("");
  }
  const empFiltro = selEmp ? selEmp.value : "todos";
  const fechaInicio = document.getElementById("filtro-fecha-inicio-conta")?.value || "";
  const fechaFin = document.getElementById("filtro-fecha-fin-conta")?.value || "";
  const tipoReporte = document.getElementById("tipo-reporte-conta")?.value || "horarios";
  ultimoReporteTipoConta = tipoReporte;
  const txtRango = document.getElementById("txt-rango-activo");
  if (txtRango) {
    let rangoStr = "Filtro activo: ";
    if (fechaInicio && fechaFin) rangoStr += `Del ${formatearFechaDDMMAAAA(fechaInicio)} al ${formatearFechaDDMMAAAA(fechaFin)}`;
    else if (fechaInicio) rangoStr += `Desde el ${formatearFechaDDMMAAAA(fechaInicio)}`;
    else if (fechaFin) rangoStr += `Hasta el ${formatearFechaDDMMAAAA(fechaFin)}`;
    else rangoStr += `Todas las jornadas cerradas`;
    rangoStr += ` · Modo: ${tipoReporte === "horarios" ? "Horarios Cumplidos" : "Liquidación de Nómina"}`;
    txtRango.innerText = rangoStr;
  }
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const filtradas = dbJornadas.filter((j) => {
    if (j.estado !== "cerrada" || !j.calculo) return false;
    if (empFiltro !== "todos" && String(j.empleadoId) !== String(empFiltro)) return false;
    if (fechaInicio && j.fecha < fechaInicio) return false;
    if (fechaFin && j.fecha > fechaFin) return false;
    return true;
  }).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const porEmpleado = {};
  filtradas.forEach((j) => {
    const usuarioEmpleado = getDBUsers().find((u) => String(u.phone) === String(j.empleadoId));
    const nombreEmpleado = j.empleadoNombre || usuarioEmpleado?.name || j.empleadoId || "Empleado";
    if (!porEmpleado[j.empleadoId]) porEmpleado[j.empleadoId] = { nombre: nombreEmpleado, filas: [] };
    j.empleadoNombre = nombreEmpleado;
    porEmpleado[j.empleadoId].filas.push(j);
  });
  const thead = document.getElementById("thead-contabilidad");
  const tbody = document.getElementById("tbody-contabilidad");
  const tfoot = document.getElementById("tfoot-contabilidad");
  if (!thead || !tbody || !tfoot) return;
  tbody.innerHTML = "";
  ultimoReporteFilasConta = [];
  let totalJornadasGlobal = 0;
  let totalHorasNetasGlobal = 0;
  let totalExtrasGlobal = 0;
  let totalRecargosGlobal = 0;
  let totalPagarGlobal = 0;
  if (tipoReporte === "horarios") {
    thead.innerHTML = `
      <tr>
        <th>Fecha</th>
        <th>Empleado</th>
        <th>Cliente</th>
        <th>Dirección de inicio</th>
        <th>Dirección de finalización</th>
        <th>Hora Entrada</th>
        <th>Hora Salida</th>
        <th>Descanso (min)</th>
        <th>Horas Netas Cumplidas</th>
        <th>Jornada Base</th>
        <th>Estado Cumplimiento</th>
        <th>Auditoría</th>
      </tr>
    `;
    Object.values(porEmpleado).forEach((grupo) => {
      let subJornadas = 0, subHorasNetas = 0;
      grupo.filas.forEach((f) => {
        const c = normalizarCalculoJornada(f, f.calculo);
        const hNetas = Number(c.horasNetas || 0);
        const jBase = Number(c.jornadaOrdinariaDia ?? 0);
        subJornadas++;
        subHorasNetas += hNetas;
        let estadoTxt = "Normal";
        let estadoColor = "#0f172a";
        if (c.totalHorasExtras > 0) {
          estadoTxt = `Excedió (+${c.totalHorasExtras}h)`;
          estadoColor = "#c2410c";
        } else if (hNetas < jBase && jBase > 0) {
          estadoTxt = `Parcial (${hNetas}h / ${jBase}h)`;
          estadoColor = "#d97706";
        }
        ultimoReporteFilasConta.push({
          tipo: "registro",
          fecha: f.fecha,
          empleado: f.empleadoNombre || getDBUsers().find((u) => String(u.phone) === String(f.empleadoId))?.name || f.empleadoId || "Empleado",
          cliente: f.cliente,
          direccionInicio: f.direccion || "No registrada",
          direccionFin: f.direccionFin || "No registrada",
          horaInicio: f.horaInicio,
          horaFin: f.horaFin,
          almuerzoMin: f.almuerzoMin ?? 0,
          horasNetas: Number(hNetas.toFixed(2)),
          jornadaBase: jBase,
          estadoTxt
        });
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${f.fecha}</td>
          <td>${f.empleadoNombre || getDBUsers().find((u) => String(u.phone) === String(f.empleadoId))?.name || f.empleadoId || "Empleado"}</td>
          <td>${f.cliente}</td>
          <td>${f.direccion || "No registrada"}</td>
          <td>${f.direccionFin || "No registrada"}</td>
          <td>${f.horaInicio}</td>
          <td>${f.horaFin}</td>
          <td>${f.almuerzoMin ?? 0} m</td>
          <td><strong>${hNetas.toFixed(2)} h</strong></td>
          <td>${jBase} h</td>
          <td style="color:${estadoColor}; font-weight:bold;">${estadoTxt}</td>
          <td><button type="button" class="btn-audit" onclick="abrirModalAuditoria('${f.id}')">Auditar</button></td>
        `;
        tbody.appendChild(tr);
      });
      totalJornadasGlobal += subJornadas;
      totalHorasNetasGlobal += subHorasNetas;
      ultimoReporteFilasConta.push({
        tipo: "subtotal",
        etiqueta: `Subtotal ${grupo.nombre}`,
        jornadas: subJornadas,
        horasNetas: Number(subHorasNetas.toFixed(2))
      });
      const trSub = document.createElement("tr");
      trSub.className = "subtotal-row";
      trSub.innerHTML = `
        <td colspan="8" style="text-align:right;">Subtotal ${grupo.nombre} (${subJornadas} jornadas):</td>
        <td><strong>${subHorasNetas.toFixed(2)} h</strong></td>
        <td colspan="3"></td>
      `;
      tbody.appendChild(trSub);
    });
    tfoot.innerHTML = `
      <tr class="gran-total-row">
        <td colspan="8" style="text-align:right;">TOTAL GENERAL (${totalJornadasGlobal} jornadas):</td>
        <td><strong>${totalHorasNetasGlobal.toFixed(2)} h</strong></td>
        <td colspan="3"></td>
      </tr>
    `;
  } else {
    thead.innerHTML = `
      <tr>
        <th>Fecha</th>
        <th>Empleado</th>
        <th>Cliente</th>
        <th>Dirección de inicio</th>
        <th>Dirección de finalización</th>
        <th>Inicio</th>
        <th>Fin</th>
        <th>Almuerzo</th>
        <th>Auditoría</th>
        <th>Total H. Extras</th>
        <th>Total Recargos</th>
        <th>H.E.D (125%)</th>
        <th>H.E.N (175%)</th>
        <th>Rec.N (35%)</th>
        <th>Rec.Dom (90%)</th>
        <th>Rec.N.Dom (125%)</th>
        <th>HED.Dom (125%)</th>
        <th>HEN.Dom (175%)</th>
        <th>Total Conceptos</th>
        <th>Valor a Pagar</th>
      </tr>
    `;
    Object.values(porEmpleado).forEach((grupo) => {
      let subExtras = 0, subRecargos = 0, subHoras = 0, subValor = 0;
      grupo.filas.forEach((f) => {
        const c = normalizarCalculoJornada(f, f.calculo);
        const hExtras = Number(c.totalHorasExtras ?? 0);
        const hRecargos = Number(c.totalHorasRecargos ?? 0);
        const hTotal = Number(c.totalHorasConceptos ?? (hExtras + hRecargos));
        const valorFila = Number(c.valorPagar || 0);
        subExtras += hExtras;
        subRecargos += hRecargos;
        subHoras += hTotal;
        subValor += valorFila;
        ultimoReporteFilasConta.push({
          tipo: "registro",
          fecha: f.fecha,
          empleado: f.empleadoNombre || getDBUsers().find((u) => String(u.phone) === String(f.empleadoId))?.name || f.empleadoId || "Empleado",
          cliente: f.cliente,
          direccionInicio: f.direccion || "No registrada",
          direccionFin: f.direccionFin || "No registrada",
          horaInicio: f.horaInicio,
          horaFin: f.horaFin,
          almuerzoMin: f.almuerzoMin ?? 0,
          totalHorasExtras: Number(hExtras.toFixed(2)),
          totalHorasRecargos: Number(hRecargos.toFixed(2)),
          heDiurna: c.heDiurna || 0,
          heNocturna: c.heNocturna || 0,
          recNocturno: c.recNocturno || 0,
          recDominical: c.recDominical || 0,
          recNoctDom: c.recNoctDom || 0,
          hedDominical: c.hedDominical || 0,
          henDominical: c.henDominical || 0,
          totalHoras: Number(hTotal.toFixed(2)),
          valorPagar: valorFila
        });
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${f.fecha}</td>
          <td>${f.empleadoNombre || getDBUsers().find((u) => String(u.phone) === String(f.empleadoId))?.name || f.empleadoId || "Empleado"}</td>
          <td>${f.cliente}</td>
          <td>${f.direccion || "No registrada"}</td>
          <td>${f.direccionFin || "No registrada"}</td>
          <td>${f.horaInicio}</td>
          <td>${f.horaFin}</td>
          <td>${f.almuerzoMin ?? 0}m</td>
          <td><button type="button" class="btn-audit" onclick="abrirModalAuditoria('${f.id}')">Auditar</button></td>
          <td><strong>${hExtras.toFixed(2)}</strong></td>
          <td>${hRecargos.toFixed(2)}</td>
          <td>${c.heDiurna || 0}</td>
          <td>${c.heNocturna || 0}</td>
          <td>${c.recNocturno || 0}</td>
          <td>${c.recDominical || 0}</td>
          <td>${c.recNoctDom || 0}</td>
          <td>${c.hedDominical || 0}</td>
          <td>${c.henDominical || 0}</td>
          <td>${hTotal.toFixed(2)}</td>
          <td>$${valorFila.toLocaleString("es-CO")}</td>
        `;
        tbody.appendChild(tr);
      });
      totalExtrasGlobal += subExtras;
      totalRecargosGlobal += subRecargos;
      totalPagarGlobal += subValor;
      ultimoReporteFilasConta.push({
        tipo: "subtotal",
        etiqueta: `Subtotal ${grupo.nombre}`,
        totalHorasExtras: Number(subExtras.toFixed(2)),
        totalHorasRecargos: Number(subRecargos.toFixed(2)),
        totalHoras: Number(subHoras.toFixed(2)),
        valorPagar: Math.round(subValor)
      });
      const trSub = document.createElement("tr");
      trSub.className = "subtotal-row";
      trSub.innerHTML = `
        <td colspan="8" style="text-align:right;">Subtotal ${grupo.nombre}:</td>
        <td>${subExtras.toFixed(2)}</td>
        <td>${subRecargos.toFixed(2)}</td>
        <td colspan="7"></td>
        <td>${subHoras.toFixed(2)}</td>
        <td>$${Math.round(subValor).toLocaleString("es-CO")}</td>
      `;
      tbody.appendChild(trSub);
    });
    tfoot.innerHTML = `
      <tr class="gran-total-row">
        <td colspan="8" style="text-align:right;">TOTAL GENERAL EXTRAS/RECARGOS:</td>
        <td>${totalExtrasGlobal.toFixed(2)}</td>
        <td>${totalRecargosGlobal.toFixed(2)}</td>
        <td colspan="7"></td>
        <td>${(totalExtrasGlobal + totalRecargosGlobal).toFixed(2)}</td>
        <td>$${Math.round(totalPagarGlobal).toLocaleString("es-CO")}</td>
      </tr>
    `;
  }
  const resumenBox = document.getElementById("resumen-dinamico-conta");
  if (resumenBox) {
    if (empFiltro !== "todos" && porEmpleado[empFiltro]) {
      const g = porEmpleado[empFiltro];
      const jornadasEmp = g.filas.length;
      const hNetasEmp = g.filas.reduce((acc, item) => acc + (normalizarCalculoJornada(item, item.calculo).horasNetas || 0), 0);
      const valEmp = g.filas.reduce((acc, item) => acc + (normalizarCalculoJornada(item, item.calculo).valorPagar || 0), 0);
      const extEmp = g.filas.reduce((acc, item) => acc + (normalizarCalculoJornada(item, item.calculo).totalHorasExtras || 0), 0);
      resumenBox.innerHTML = `
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; font-size: 0.85rem;">
          <strong style="color: #040B5D; font-size: 0.95rem;">Resumen de ${g.nombre}</strong><br>
          📅 <strong>Jornadas laboradas:</strong> ${jornadasEmp} días | ⏱️ <strong>Horas netas:</strong> ${hNetasEmp.toFixed(2)} h<br>
          ⚡ <strong>Horas extras acumuladas:</strong> ${extEmp.toFixed(2)} h | 💰 <strong>A pagar en extras/recargos:</strong> $${Math.round(valEmp).toLocaleString("es-CO")}
        </div>
      `;
    } else {
      resumenBox.innerHTML = `
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px; font-size: 0.82rem; color: #475569;">
          Selecciona un empleado específico para ver su consolidado individual de asistencia y extras.
        </div>
      `;
    }
  }
}
function exportarExcelContabilidad() {
  const tipoReporte = ultimoReporteTipoConta;
  let encabezados = [];
  let filasHtml = "";
  if (tipoReporte === "horarios") {
    encabezados = [
      "Fecha", "Empleado", "Cliente", "Dirección de inicio", "Dirección de finalización", "Hora Entrada", "Hora Salida",
      "Descanso (min)", "Horas Netas Cumplidas", "Jornada Base", "Estado Cumplimiento"
    ];
    ultimoReporteFilasConta.forEach((item) => {
      if (item.tipo === "registro") {
        filasHtml += `
          <tr>
            <td>${item.fecha}</td><td>${item.empleado}</td><td>${item.cliente}</td><td>${item.direccionInicio}</td><td>${item.direccionFin}</td>
            <td>${item.horaInicio}</td><td>${item.horaFin}</td><td>${item.almuerzoMin}</td>
            <td>${item.horasNetas}</td><td>${item.jornadaBase}</td><td>${item.estadoTxt}</td>
          </tr>`;
      } else if (item.tipo === "subtotal") {
        filasHtml += `
          <tr style="font-weight:bold;background:#eff6ff;">
            <td colspan="8">${item.etiqueta} (${item.jornadas} jornadas)</td>
            <td>${item.horasNetas}</td>
            <td colspan="2"></td>
          </tr>`;
      }
    });
  } else {
    encabezados = [
      "Fecha", "Empleado", "Cliente", "Dirección de inicio", "Dirección de finalización", "Hora Inicio", "Hora Fin", "Almuerzo (min)",
      "Total Horas Extras", "Total Horas Recargos",
      "H.E. Diurna (125%)", "H.E. Nocturna (175%)", "Rec. Nocturno (35%)", "Rec. Dominical (90%)",
      "Rec. Noct. Dom/Fest (125%)", "H.E.D. Dom/Fest (125%)", "H.E.N. Dom/Fest (175%)",
      "Total Conceptos", "Valor a Pagar"
    ];
    ultimoReporteFilasConta.forEach((item) => {
      if (item.tipo === "registro") {
        filasHtml += `
          <tr>
            <td>${item.fecha}</td><td>${item.empleado}</td><td>${item.cliente}</td><td>${item.direccionInicio}</td><td>${item.direccionFin}</td>
            <td>${item.horaInicio}</td><td>${item.horaFin}</td><td>${item.almuerzoMin}</td>
            <td>${item.totalHorasExtras}</td><td>${item.totalHorasRecargos}</td>
            <td>${item.heDiurna}</td><td>${item.heNocturna}</td><td>${item.recNocturno}</td>
            <td>${item.recDominical}</td><td>${item.recNoctDom}</td><td>${item.hedDominical}</td>
            <td>${item.henDominical}</td><td>${item.totalHoras}</td><td>${item.valorPagar}</td>
          </tr>`;
      } else if (item.tipo === "subtotal") {
        filasHtml += `
          <tr style="font-weight:bold;background:#eff6ff;">
            <td colspan="9">${item.etiqueta}</td>
            <td>${item.totalHorasExtras}</td><td>${item.totalHorasRecargos}</td>
            <td colspan="7"></td>
            <td>${item.totalHoras}</td><td>${item.valorPagar}</td>
          </tr>`;
      }
    });
  }
  const htmlExcel = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head><meta charset="UTF-8"></head>
    <body>
      <table border="1">
        <thead><tr>${encabezados.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
        <tbody>${filasHtml}</tbody>
      </table>
    </body>
    </html>`;
  const blob = new Blob([htmlExcel], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `reporte_${tipoReporte}_ayax_${obtenerFechaLocalYYYYMMDD()}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function abrirModalAuditoria(id) {
  const dbJornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const j = dbJornadas.find((item) => item.id === id);
  if (!j || !j.calculo) return;
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  const ocultarDinero = esUsuarioOperarioHoras(usuarioActivo);
  const c = normalizarCalculoJornada(j, j.calculo);
  const valorPagar = Number(c.valorPagar || 0);
  document.getElementById("auditoria-titulo-txt").innerText = `Auditoría · ${j.empleadoNombre}`;
  const novValidas = Array.isArray(j.fotosNovedades)
    ? j.fotosNovedades.map(normalizarUrlMedia).filter(esUrlImagenValida)
    : [];
  const novHtml = novValidas.length
    ? `<div class="audit-grid">${novValidas.map((f, i) => `
        <div class="audit-photo-card">
          <strong>Evidencia Novedad #${i + 1}</strong>
          <img src="${f}" alt="Novedad" onclick="abrirVisorFoto('Evidencia Novedad #${i + 1} · ${j.empleadoNombre}', this.src)">
          <button type="button" class="btn-secondary-small" style="width: 100%; margin-top: 6px;" onclick="abrirVisorFoto('Evidencia Novedad #${i + 1} · ${j.empleadoNombre}', this.previousElementSibling.src)">🔍 Ver completa</button>
        </div>
      `).join("")}</div>`
    : `<p class="muted">Sin fotos adicionales de novedad.</p>`;
  const fotoInicioUrl = normalizarUrlMedia(j.fotoInicio);
  const fotoFinUrl = normalizarUrlMedia(j.fotoFin);
  const estadoInicioDrive = esUrlRemotaDrive(fotoInicioUrl)
    ? "Respaldada en Google Drive"
    : "Pendiente de subir a Drive (guardada localmente)";
  const estadoFinDrive = esUrlRemotaDrive(fotoFinUrl)
    ? "Respaldada en Google Drive"
    : "Pendiente de subir a Drive (guardada localmente)";
  const inicioCardHtml = esUrlImagenValida(fotoInicioUrl)
    ? `<div class="audit-photo-card">
        <strong>Foto de Inicio (Apertura)</strong>
        <img src="${fotoInicioUrl}" alt="Foto Inicio" onclick="abrirVisorFoto('Foto de Inicio · ${j.empleadoNombre}', this.src)">
        <small class="muted" style="display:block; margin-top:4px; font-size:0.72rem;">${estadoInicioDrive}</small>
        <button type="button" class="btn-secondary-small" style="width: 100%; margin-top: 6px;" onclick="abrirVisorFoto('Foto de Inicio · ${j.empleadoNombre}', this.previousElementSibling.previousElementSibling.src)">🔍 Ver completa</button>
      </div>`
    : `<div class="audit-photo-card"><strong>Foto de Inicio (Apertura)</strong><p class="muted" style="margin-top:8px;">${estadoInicioDrive}</p></div>`;
  const finCardHtml = esUrlImagenValida(fotoFinUrl)
    ? `<div class="audit-photo-card">
        <strong>Foto de Cierre (Finalización)</strong>
        <img src="${fotoFinUrl}" alt="Foto Fin" onclick="abrirVisorFoto('Foto de Cierre · ${j.empleadoNombre}', this.src)">
        <small class="muted" style="display:block; margin-top:4px; font-size:0.72rem;">${estadoFinDrive}</small>
        <button type="button" class="btn-secondary-small" style="width: 100%; margin-top: 6px;" onclick="abrirVisorFoto('Foto de Cierre · ${j.empleadoNombre}', this.previousElementSibling.previousElementSibling.src)">🔍 Ver completa</button>
      </div>`
    : `<div class="audit-photo-card"><strong>Foto de Cierre (Finalización)</strong><p class="muted" style="margin-top:8px;">${estadoFinDrive}</p></div>`;
  const totalesLine = ocultarDinero
    ? `<strong>Total H. Extras:</strong> ${c.totalHorasExtras ?? 0} h · <strong>Total Recargos:</strong> ${c.totalHorasRecargos ?? 0} h`
    : `<strong>Total H. Extras:</strong> ${c.totalHorasExtras ?? 0} h · <strong>Total Recargos:</strong> ${c.totalHorasRecargos ?? 0} h · <strong>A Pagar:</strong> $${valorPagar.toLocaleString("es-CO")}`;
  const puedeEditar = ["admin", "contabilidad"].includes(normalizarTexto(usuarioActivo?.role));
  document.getElementById("auditoria-body-content").innerHTML = `
    <div class="audit-summary">
      <strong>Cliente:</strong> ${j.cliente}<br>
      <strong>Dirección Inicio:</strong> ${j.direccion}<br>
      <strong>Dirección Cierre:</strong> ${j.direccionFin || j.direccion || "No registrada"}<br>
      <strong>Tipo de Día:</strong> ${c.esDomingoOFestivo ? "Domingo / Festivo" : "Día Hábil"} (Jornada base: ${c.jornadaOrdinariaDia ?? 8.5}h)<br>
      <strong>Horario:</strong> ${j.horaInicio} a ${j.horaFin} | <strong>Almuerzo/Descanso:</strong> ${j.almuerzoMin ?? 0} min<br>
      <strong>Horas Netas Cumplidas:</strong> ${c.horasNetas ?? 0} h<br>
      <strong>Observaciones:</strong> ${j.observaciones || "Ninguna"}<br>
      ${totalesLine}
    </div>
    <div class="audit-grid">
      ${inicioCardHtml}
      ${finCardHtml}
    </div>
    <h4 style="margin-top: 15px; color: #040B5D;">Evidencias de Novedades</h4>
    ${novHtml}
    ${puedeEditar ? `<div style="display:flex;justify-content:flex-end;margin-top:16px;">
      <button type="button" class="btn-primary" onclick="abrirEdicionJornada('${String(j.id).replace(/'/g, "\\'")}')">Editar jornada</button>
    </div>` : ""}
  `;
  document.getElementById("modalAuditoriaConta").classList.remove("hidden");
}

function abrirEdicionJornada(id) {
  const usuario = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  if (!["admin", "contabilidad"].includes(normalizarTexto(usuario?.role))) {
    alert("No tienes permisos para editar jornadas.");
    return;
  }
  const jornadas = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const j = jornadas.find((x) => String(x.id) === String(id));
  if (!j || j.estado !== "cerrada") {
    alert("Solo se pueden corregir jornadas cerradas.");
    return;
  }
  document.getElementById("auditoria-body-content").innerHTML = `
    <form onsubmit="guardarEdicionJornada(event, '${String(j.id).replace(/'/g, "\\'")}')">
      <p><strong>${j.empleadoNombre || j.empleadoId}</strong> · ${j.fecha}</p>
      <label for="edicion-hora-inicio">Hora de inicio</label>
      <input id="edicion-hora-inicio" type="time" value="${j.horaInicio || ""}" required>
      <label for="edicion-hora-fin">Hora de finalización</label>
      <input id="edicion-hora-fin" type="time" value="${j.horaFin || ""}" required>
      <label for="edicion-almuerzo">Almuerzo / descanso (minutos)</label>
      <input id="edicion-almuerzo" type="number" min="0" max="720" step="1" value="${Number(j.almuerzoMin || 0)}" required>
      <label for="edicion-motivo">Motivo de la corrección</label>
      <textarea id="edicion-motivo" rows="3" maxlength="500" required placeholder="Describe por qué se corrige este registro"></textarea>
      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;">
        <button type="button" class="btn-secondary-small" onclick="abrirModalAuditoria('${String(j.id).replace(/'/g, "\\'")}')">Cancelar</button>
        <button type="submit" class="btn-primary">Guardar corrección</button>
      </div>
    </form>
    <p class="muted" style="font-size:.8rem;margin-top:10px;">Se recalcularán las horas de esta jornada y los acumulados semanales del empleado.</p>
  `;
}

async function guardarEdicionJornada(event, id) {
  event.preventDefault();
  const usuario = JSON.parse(localStorage.getItem("usuario_activo") || "null");
  if (!["admin", "contabilidad"].includes(normalizarTexto(usuario?.role))) {
    alert("No tienes permisos para editar jornadas.");
    return;
  }
  if (!navigator.onLine) {
    alert("Necesitas conexión a internet para guardar la corrección en Neon.");
    return;
  }
  const db = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  const indice = db.findIndex((x) => String(x.id) === String(id));
  if (indice < 0) return alert("No se encontró la jornada.");
  const original = { ...db[indice] };
  const horaInicio = document.getElementById("edicion-hora-inicio").value;
  const horaFin = document.getElementById("edicion-hora-fin").value;
  const almuerzoMin = Number(document.getElementById("edicion-almuerzo").value);
  const motivo = document.getElementById("edicion-motivo").value.trim();
  if (!horaInicio || !horaFin || !Number.isInteger(almuerzoMin) || almuerzoMin < 0 || almuerzoMin > 720 || !motivo) {
    return alert("Revisa las horas, el almuerzo y el motivo.");
  }
  const inicioMin = Number(horaInicio.slice(0,2))*60 + Number(horaInicio.slice(3,5));
  const finMin = Number(horaFin.slice(0,2))*60 + Number(horaFin.slice(3,5));
  const duracion = (finMin - inicioMin + 1440) % 1440;
  if (duracion <= 0 || almuerzoMin > duracion) return alert("La hora final debe ser posterior al inicio y el descanso no puede superar la jornada.");
  if (original.horaInicio === horaInicio && original.horaFin === horaFin && Number(original.almuerzoMin || 0) === almuerzoMin) {
    return alert("No hay cambios para guardar.");
  }

  db[indice] = { ...original, horaInicio, horaFin, almuerzoMin };
  recalcularCalculosJornadas(db);
  const editada = db[indice];
  const payload = prepararPayloadLigeroParaNeon(editada);
  payload.motivoEdicion = motivo;
  payload.usuarioEdicion = {
    nombre: String(usuario.name || "Usuario"),
    identificador: String(usuario.phone || ""),
    rol: String(usuario.role || "")
  };
  try {
    const resp = await fetch("/api/jornadas", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const resultado = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(resultado.error || "No se pudo guardar la corrección.");
    localStorage.setItem("ayax_jornadas_db", JSON.stringify(db));

    // Persistir en Neon los cálculos semanales que hayan cambiado por la corrección.
    const inicioSemana = obtenerInicioSemanaLaboral(editada.fecha);
    for (const j of db) {
      if (j.estado === "cerrada" && String(j.empleadoId) === String(editada.empleadoId) &&
          obtenerInicioSemanaLaboral(j.fecha) === inicioSemana && String(j.id) !== String(editada.id)) {
        await guardarJornadaEnNube(j);
      }
    }
    alert("Corrección guardada en Neon. Se recalcularon los acumulados semanales.");
    abrirModalAuditoria(id);
    renderReporteContabilidad();
  } catch (error) {
    console.error("Error al corregir jornada:", error);
    alert(`No se confirmó el cambio en Neon: ${error.message}`);
  }
}
function abrirVisorFoto(titulo, src) {
  const urlFinal = normalizarUrlMedia(src);
  if (!urlFinal) return;
  const modal = document.getElementById("modalVisorFoto");
  const tituloEl = document.getElementById("visor-foto-titulo");
  const imgEl = document.getElementById("visor-foto-img");
  if (tituloEl) tituloEl.innerText = titulo || "Vista Ampliada";
  if (imgEl) imgEl.src = urlFinal;
  if (modal) modal.classList.remove("hidden");
}
function cerrarVisorFoto() {
  const modal = document.getElementById("modalVisorFoto");
  const imgEl = document.getElementById("visor-foto-img");
  if (modal) modal.classList.add("hidden");
  if (imgEl) imgEl.src = "";
}
function cerrarModalAuditoria() {
  document.getElementById("modalAuditoriaConta").classList.add("hidden");
}
// ==========================================
// RENDERIZADO DE TAREAS PENDIENTES (OPERARIO Y PROYECTOS)
// ==========================================
function renderTasks() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo"));
  if (usuarioActivo && usuarioActivo.role === "redes") {
    renderPanelRedesParaDanilo();
    return;
  }
  const containerPendientes = document.getElementById("listPendientes");
  if (!containerPendientes) return;
  containerPendientes.innerHTML = "";
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const esAdmin = normalizarTexto(usuarioActivo?.role) === "admin";
  const nombreUsuario = normalizarTexto(usuarioActivo?.name);
  let countP = 0;
  savedTasks.forEach((task) => {
    const estado = task.estado || "pendiente";
    const asignadaAlUsuario = !task.operador || normalizarTexto(task.operador) === nombreUsuario || esAdmin;
    if (!asignadaAlUsuario) return;
    if (estado === "pendiente" || estado === "en_proceso") {
      countP++;
      const card = document.createElement("div");
      card.className = "task-card";
      card.innerHTML = `
        <div class="task-header">
          <span class="task-code">${task.id} ${task.titulo ? "· " + task.titulo : ""}</span>
          <small style="color: #64748b;">${estado === "en_proceso" ? "En proceso" : "Pendiente"}</small>
        </div>
        <p class="task-client"><strong>Cliente:</strong> ${task.cliente}</p>
        <p class="task-client"><strong>Ubicación:</strong> ${task.direccion || task.ubicacion || "N/A"}</p>
        <p class="task-client"><strong>Equipo:</strong> ${task.maquinaria || "N/A"}</p>
        <button type="button" class="btn-primary" onclick="openTask('${task.id}')" style="margin-top: 10px;">
          ${estado === "en_proceso" ? "Continuar Servicio" : "Iniciar Servicio"}
        </button>
      `;
      containerPendientes.appendChild(card);
    }
  });
  const countPendElem = document.getElementById("countPendientes");
  if (countPendElem) countPendElem.innerText = countP;
  filterFinalized();
}
// ==========================================
// PANEL EXCLUSIVO DE REDES (DANILO) - DESCARGA ZIP
// ==========================================
function renderPanelRedesParaDanilo() {
  const containerFinalizadas = document.getElementById("listFinalizadas");
  if (!containerFinalizadas) return;
  const pdfBox = document.getElementById("pdfButtonContainer");
  if (pdfBox) pdfBox.classList.add("hidden");
  const searchBox = document.querySelector("#secFinalizadas .search-box");
  if (searchBox) searchBox.classList.add("hidden");
  containerFinalizadas.innerHTML = "";
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const headerNotice = document.createElement("div");
  headerNotice.style.cssText = "background: #e0f2fe; color: #0369a1; padding: 12px; border-radius: 6px; margin-bottom: 12px; font-weight: bold; border: 1px solid #bae6fd; font-size: 0.85rem;";
  headerNotice.innerHTML = `📥 Descargar fotos redes`;
  containerFinalizadas.appendChild(headerNotice);
  const tabsContainer = document.createElement("div");
  tabsContainer.style.cssText = "display: flex; gap: 8px; margin-bottom: 15px;";
  tabsContainer.innerHTML = `
    <button type="button" onclick="cambiarTabRedes('pendientes')" style="flex: 1; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; background: ${tabRedesActiva === "pendientes" ? "#040B5D" : "#e2e8f0"}; color: ${tabRedesActiva === "pendientes" ? "#ffffff" : "#334155"};">
      📥 Pendientes por Descargar
    </button>
    <button type="button" onclick="cambiarTabRedes('historial')" style="flex: 1; padding: 10px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; background: ${tabRedesActiva === "historial" ? "#040B5D" : "#e2e8f0"}; color: ${tabRedesActiva === "historial" ? "#ffffff" : "#334155"};">
      📁 Historial Descargadas
    </button>
  `;
  containerFinalizadas.appendChild(tabsContainer);
  const tareasFiltradas = savedTasks.filter((task) => {
    let cantFotosTotal = 0;
    if (task.diasDetalle && task.diasDetalle.length > 0) {
      cantFotosTotal = task.diasDetalle.reduce((acc, d) => acc + (d.fotosLista ? d.fotosLista.length : 0), 0);
    }
    if (cantFotosTotal === 0) return false;
    return tabRedesActiva === "pendientes" ? !task.descargadoRedes : task.descargadoRedes === true;
  });
  if (tareasFiltradas.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-msg";
    emptyMsg.style.textAlign = "center";
    emptyMsg.style.padding = "20px";
    emptyMsg.innerText = tabRedesActiva === "pendientes"
      ? "¡Excelente! No hay tareas pendientes por descargar en este momento."
      : "No hay registros en el historial de descargas aún.";
    containerFinalizadas.appendChild(emptyMsg);
    return;
  }
  tareasFiltradas.forEach((task) => {
    const cantFotosTotal = task.diasDetalle.reduce((acc, d) => acc + (d.fotosLista ? d.fotosLista.length : 0), 0);
    const isFinalizada = task.estado === "finalizada";
    const card = document.createElement("div");
    card.className = "task-card";
    card.style.cssText = `background: white; padding: 15px; border-radius: 8px; margin-bottom: 12px; border: 1px solid ${tabRedesActiva === "pendientes" ? "#BF956E" : "#cbd5e1"};`;
    card.innerHTML = `
      <div class="task-header">
        <span class="task-code" style="color: ${isFinalizada ? "#27ae60" : "#040B5D"}; font-weight: bold;">
          Tarea ${task.id} (${isFinalizada ? "Finalizada" : "En Progreso / Activa"})
        </span>
        <small style="color: #64748b;">${new Date(task.fechaActualizacion || task.fechaCreacion || Date.now()).toLocaleDateString()}</small>
      </div>
      <p class="task-client"><strong>Cliente:</strong> ${task.cliente}</p>
      <p class="task-client"><strong>Días Registrados / Horas:</strong> ${task.diasDetalle ? task.diasDetalle.length : 1} días (${task.totalHoras || 0.0} hrs)</p>
      <p class="task-client" style="color: #0369a1; font-weight: 600;">📷 Fotos disponibles en paquete: ${cantFotosTotal}</p>
      ${task.descargadoRedes ? `<p style="font-size: 0.75rem; color: #16a34a; margin-top: 4px; font-weight: bold;">✔ Descargado el: ${new Date(task.fechaDescargaRedes).toLocaleString()}</p>` : ""}
      <div style="margin-top: 12px; display: flex; gap: 8px;">
        <button type="button" onclick="descargarEvidenciasTarea('${task.id}')" style="background: ${tabRedesActiva === "pendientes" ? "#040B5D" : "#475569"}; color: white; border: none; padding: 10px 14px; border-radius: 6px; font-weight: bold; cursor: pointer; flex: 1; font-size: 0.85rem;">
          ${tabRedesActiva === "pendientes" ? "📦 Descargar Paquete de Evidencias (ZIP)" : "🔄 Volver a Descargar ZIP"}
        </button>
      </div>
    `;
    containerFinalizadas.appendChild(card);
  });
}
function cambiarTabRedes(tab) {
  tabRedesActiva = tab;
  renderPanelRedesParaDanilo();
}
async function descargarEvidenciasTarea(taskId) {
  let savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const task = savedTasks.find((t) => String(t.id) === String(taskId));
  if (!task || !task.diasDetalle || task.diasDetalle.length === 0) {
    alert("No hay evidencias fotográficas registradas para esta tarea.");
    return;
  }
  if (typeof JSZip === "undefined") {
    alert("La librería JSZip no está cargada en la aplicación.");
    return;
  }
  savedTasks = savedTasks.map((t) => {
    if (String(t.id) === String(taskId)) {
      return {
        ...t,
        descargadoRedes: true,
        fechaDescargaRedes: new Date().toISOString()
      };
    }
    return t;
  });
  localStorage.setItem("ayax_tasks_db", JSON.stringify(savedTasks));
  renderPanelRedesParaDanilo();
  const zip = new JSZip();
  const folderName = `Tarea_${String(task.id).replace(/[^a-zA-Z0-9]/g, "_")}_${String(task.cliente || "").replace(/[^a-zA-Z0-9]/g, "_")}`;
  const taskFolder = zip.folder(folderName);
  let fotosAgregadas = 0;
  task.diasDetalle.forEach((day) => {
    if (day.fotosLista && day.fotosLista.length > 0) {
      day.fotosLista.forEach((fotoObj, index) => {
        let base64Data = "";
        if (typeof fotoObj === "string") {
          base64Data = fotoObj.split(",")[1];
        } else if (fotoObj && fotoObj.data) {
          base64Data = fotoObj.data.split(",")[1];
        }
        if (base64Data) {
          const fileName = `Dia_${day.dayNum}_Evidencia_${index + 1}.jpg`;
          taskFolder.file(fileName, base64Data, { base64: true });
          fotosAgregadas++;
        }
      });
    }
  });
  if (fotosAgregadas === 0) {
    alert("No se encontraron archivos de imagen adjuntos en esta tarea.");
    return;
  }
  try {
    const content = await zip.generateAsync({ type: "blob" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(content);
    link.download = `${folderName}_Evidencias.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error("Error al generar el ZIP:", err);
  }
}
// ==========================================
// FILTRADO DE TAREAS FINALIZADAS
// ==========================================
function filterFinalized() {
  const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo"));
  if (usuarioActivo && usuarioActivo.role === "redes") {
    renderPanelRedesParaDanilo();
    return;
  }
  const pdfBox = document.getElementById("pdfButtonContainer");
  if (pdfBox) pdfBox.classList.remove("hidden");
  const searchBox = document.querySelector("#secFinalizadas .search-box");
  if (searchBox) searchBox.classList.remove("hidden");
  const textQuery = document.getElementById("searchInput") ? document.getElementById("searchInput").value.toLowerCase().trim() : "";
  const dateQuery = document.getElementById("searchDate") ? document.getElementById("searchDate").value : "";
  const containerFinalizadas = document.getElementById("listFinalizadas");
  if (!containerFinalizadas) return;
  containerFinalizadas.innerHTML = "";
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  let matchCount = 0;
  let totalFinalizedCount = 0;
  savedTasks.forEach((task) => {
    if (task.estado === "finalizada") {
      const taskDateObj = new Date(task.fechaFinalizacion || task.fechaCreacion || Date.now());
      const taskDateStr = obtenerFechaLocalYYYYMMDD(taskDateObj);
      const matchesCurrentMonthYear = (taskDateObj.getMonth() === currentMonth && taskDateObj.getFullYear() === currentYear);
      if (matchesCurrentMonthYear || dateQuery) {
        totalFinalizedCount++;
        const matchesText = String(task.id).toLowerCase().includes(textQuery) || String(task.cliente || "").toLowerCase().includes(textQuery);
        const matchesDate = !dateQuery || taskDateStr === dateQuery;
        if (matchesText && matchesDate) {
          matchCount++;
          const card = document.createElement("div");
          card.className = "task-card";
          card.style.borderColor = "#27ae60";
          card.innerHTML = `
            <div class="task-header">
              <span class="task-code" style="color: #27ae60;">${task.id} (Finalizada)</span>
              <small style="color: #27ae60;">${taskDateObj.toLocaleDateString()}</small>
            </div>
            <p class="task-client"><strong>Cliente:</strong> ${task.cliente}</p>
            <p class="task-client"><strong>Total Días:</strong> ${task.totalDias || 1}</p>
            <p class="task-client" style="color: #27ae60; font-weight: 700; margin-top: 6px;">Total Horas: ${task.totalHoras || 0.0} Horas</p>
          `;
          containerFinalizadas.appendChild(card);
        }
      }
    }
  });
  const countElem = document.getElementById("countFinalizadas");
  if (countElem) countElem.innerText = totalFinalizedCount;
  const btnPdfContainer = document.getElementById("pdfButtonContainer");
  if (matchCount === 0) {
    containerFinalizadas.innerHTML = `<p class="empty-msg">No se encontraron tareas finalizadas para este mes o con esos criterios.</p>`;
    if (btnPdfContainer) btnPdfContainer.classList.add("hidden");
  } else {
    if (btnPdfContainer) btnPdfContainer.classList.remove("hidden");
  }
}
// ==========================================
// CONTROL DEL WIZARD DE TAREAS (OPERARIOS / ADMIN)
// ==========================================
function openTask(id) {
  let savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const task = savedTasks.find((t) => String(t.id) === String(id));
  if (!task) return;
  if (task.estado === "cancelada") {
    alert("Tarea cancelada. No es posible iniciar ni registrar información en esta tarea.");
    renderTasks();
    return;
  }
  savedTasks = savedTasks.map((t) => String(t.id) === String(id) && (t.estado || "pendiente") === "pendiente"
    ? { ...t, estado: "en_proceso", fechaInicioEjecucion: new Date().toISOString() }
    : t);
  localStorage.setItem("ayax_tasks_db", JSON.stringify(savedTasks));
  currentActiveTaskId = id;
  document.getElementById("mainNavTabs").classList.add("hidden");
  document.getElementById("secPendientes").classList.add("hidden");
  document.getElementById("secFinalizadas").classList.add("hidden");
  const secWizard = document.getElementById("secWizard");
  secWizard.classList.remove("hidden");
  document.getElementById("wizardTitle").innerText = `${id} · Operación`;
  document.getElementById("daysContainer").innerHTML = "";
  const daysListContainer = document.getElementById("daysListContainer");
  if (daysListContainer) daysListContainer.innerHTML = "";
  totalDaysCreated = 0;
  if (task.diasDetalle && task.diasDetalle.length > 0) {
    currentDaysData = [...task.diasDetalle];
    totalDaysCreated = currentDaysData.length;
    renderDaysAccordion();
  } else {
    currentDaysData = [];
  }
  addNewDay();
}
function closeWizard() {
  document.getElementById("secWizard").classList.add("hidden");
  document.getElementById("secSignatures").classList.add("hidden");
  document.getElementById("secReporte").classList.add("hidden");
  document.getElementById("mainNavTabs").classList.remove("hidden");
  document.getElementById("secPendientes").classList.remove("hidden");
  renderTasks();
}
// ==========================================
// GESTIÓN DE DÍAS Y MÚLTIPLES FOTOS
// ==========================================
function addNewDay() {
  totalDaysCreated++;
  fotosDiaTemporal = [];
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const currentTask = savedTasks.find((t) => String(t.id) === String(currentActiveTaskId)) || {};
  const opsOptions = getDBOperadores().map((o) => {
    const sel = currentTask.operador && normalizarTexto(currentTask.operador) === normalizarTexto(o) ? "selected" : "";
    return `<option value="${o}" ${sel}>${o}</option>`;
  }).join("");
  const apsOptions = getDBAparejadores().map((a) => `<option value="${a}">${a}</option>`).join("");
  const vehsOptions = getDBVehiculos().map((v) => {
    const sel = currentTask.maquinaria && normalizarTexto(currentTask.maquinaria) === normalizarTexto(v.etiqueta) ? "selected" : "";
    return `<option value="${v.etiqueta}" ${sel}>${v.etiqueta}</option>`;
  }).join("");
  const container = document.getElementById("daysContainer");
  const dayCard = document.createElement("div");
  dayCard.className = "day-card";
  dayCard.id = `dayCard-${totalDaysCreated}`;
  dayCard.innerHTML = `
    <div class="day-card-header">
      <span class="day-card-title">Día #${totalDaysCreated} (En curso)</span>
      <span id="hours-display-${totalDaysCreated}" class="calculated-hours">0.0 Horas</span>
    </div>
    <div class="form-group">
      <label>Dirección de Trabajo *</label>
      <input type="text" id="dir-day-${totalDaysCreated}" value="${currentTask.direccion || ""}" placeholder="Ej: Vía Cerritos Km 4">
    </div>
    <div class="form-group">
      <label>Descripción Corta de la Labor Realizada *</label>
      <input type="text" id="desc-day-${totalDaysCreated}" value="${currentTask.titulo || ""}" placeholder="Ej: Izaje de estructura metálica">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Vehículo / Grúa *</label>
        <select id="grua-day-${totalDaysCreated}" class="form-control">
          <option value="">-- Seleccione Grúa --</option>
          ${vehsOptions}
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Operador *</label>
        <select id="op-day-${totalDaysCreated}" class="form-control">
          <option value="">-- Operador --</option>
          ${opsOptions}
        </select>
      </div>
      <div class="form-group">
        <label>Aparejador *</label>
        <select id="ap-day-${totalDaysCreated}" class="form-control">
          <option value="">-- Aparejador --</option>
          ${apsOptions}
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Hora Inicio *</label>
        <div style="display: flex; gap: 6px;">
          <input type="time" id="hini-day-${totalDaysCreated}" class="form-control" onchange="calculateHours(${totalDaysCreated})" style="flex: 1;">
          <button type="button" onclick="setNow('hini-day-${totalDaysCreated}')" style="padding: 0 10px; background: #BF956E; color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">Ahora</button>
        </div>
      </div>
      <div class="form-group">
        <label>Hora Final *</label>
        <div style="display: flex; gap: 6px;">
          <input type="time" id="hfin-day-${totalDaysCreated}" class="form-control" onchange="calculateHours(${totalDaysCreated})" style="flex: 1;">
          <button type="button" onclick="setNow('hfin-day-${totalDaysCreated}')" style="padding: 0 10px; background: #BF956E; color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">Ahora</button>
        </div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Km/Hr Inicial *</label>
        <input type="number" id="kmini-day-${totalDaysCreated}" placeholder="Ej: 12000">
      </div>
      <div class="form-group">
        <label>Km/Hr Final *</label>
        <input type="number" id="kmfin-day-${totalDaysCreated}" placeholder="Ej: 12150">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Combustible Inicial (Gal)</label>
        <input type="number" id="combi-day-${totalDaysCreated}" placeholder="Ej: 40">
      </div>
      <div class="form-group">
        <label>Combustible Final (Gal)</label>
        <input type="number" id="combf-day-${totalDaysCreated}" placeholder="Ej: 25">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label>Urea Inicial (Gal)</label>
        <input type="number" id="ureai-day-${totalDaysCreated}" placeholder="Ej: 10">
      </div>
      <div class="form-group">
        <label>Urea Final (Gal)</label>
        <input type="number" id="ureaf-day-${totalDaysCreated}" placeholder="Ej: 5">
      </div>
    </div>
    <div class="form-group">
      <label>Observaciones / Novedades en Sitio (Rayones, Varadas, etc.)</label>
      <textarea id="obs-day-${totalDaysCreated}" rows="2" placeholder="Describa cualquier novedad ocurrida..."></textarea>
    </div>
    <div class="form-group" style="background: #f0fdf4; padding: 14px; border-radius: 8px; border: 2px dashed #27ae60; margin-bottom: 15px;">
      <label style="color: #27ae60; font-weight: bold; display: block; margin-bottom: 6px;">
        📸 Evidencias Fotográficas del Día * (Puede tomar varias)
      </label>
      <p style="font-size: 0.75rem; color: #555; margin-bottom: 10px;">Tome o seleccione cuántas fotos necesite. Todas se estamparán automáticamente con los datos corporativos.</p>
      <input type="file" id="input-foto-multi-${totalDaysCreated}" accept="image/*" capture="environment" style="display: none;" onchange="procesarFotoMulti(event, ${totalDaysCreated})">
      <button type="button" onclick="document.getElementById('input-foto-multi-${totalDaysCreated}').click()" style="background: #27ae60; color: white; border: none; padding: 10px 16px; border-radius: 6px; font-weight: bold; cursor: pointer; width: 100%; font-size: 0.9rem;">
        📸 Tomar o Seleccionar Foto
      </button>
      <div id="galeria-fotos-${totalDaysCreated}" style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 8px;"></div>
    </div>
    <button type="button" id="btnSaveDay-${totalDaysCreated}" class="btn-save-day" onclick="saveDayRecord(${totalDaysCreated})" style="background-color: #040B5D; color: white; padding: 12px; width: 100%; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; margin-top: 5px;">
      Guardar Día #${totalDaysCreated}
    </button>
  `;
  container.appendChild(dayCard);
}
function procesarFotoMulti(event, dayNum) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      const footerHeight = 125;
      canvas.height = img.height + footerHeight;
      ctx.drawImage(img, 0, 0);
      ctx.fillStyle = "#040B5D";
      ctx.fillRect(0, img.height, canvas.width, footerHeight);
      ctx.fillStyle = "#BF956E";
      ctx.fillRect(0, img.height, canvas.width, 6);
      const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
      const currentTask = savedTasks.find((t) => String(t.id) === String(currentActiveTaskId)) || {};
      const clienteNombre = currentTask.cliente || "CLIENTE GENERAL";
      const numTarea = currentActiveTaskId || "S/N";
      const gruaElem = document.getElementById(`grua-day-${dayNum}`);
      const grua = (gruaElem && gruaElem.value) ? gruaElem.value : "Grúa General";
      const inputDirElement = document.getElementById(`dir-day-${dayNum}`);
      const dirInput = (inputDirElement && inputDirElement.value.trim()) ? inputDirElement.value.trim() : (currentTask.direccion || "Pereira");
      const ciudadTexto = dirInput.includes(",") ? dirInput.split(",")[0].trim() : dirInput;
      const ahora = new Date();
      const fechaActual = ahora.toLocaleDateString();
      const horaActual = ahora.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const colIzquierdaX = Math.max(15, Math.floor(canvas.width * 0.025));
      const colDerechaX = Math.floor(canvas.width * 0.52);
      const fontSize = Math.max(12, Math.floor(canvas.width * 0.021));
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `bold ${fontSize + 2}px sans-serif`;
      ctx.fillText(`AYAX | ${numTarea}`, colIzquierdaX, img.height + 32);
      ctx.fillText(`Vehículo: ${grua}`, colDerechaX, img.height + 32);
      ctx.font = `${fontSize}px sans-serif`;
      ctx.fillText(`Cliente: ${clienteNombre}`, colIzquierdaX, img.height + 64);
      ctx.fillText(`Fecha: ${fechaActual}`, colDerechaX, img.height + 64);
      ctx.fillText(`Ciudad: ${ciudadTexto}`, colIzquierdaX, img.height + 96);
      ctx.fillText(`Hora: ${horaActual}`, colDerechaX, img.height + 96);
      const fotoSelladaBase64 = canvas.toDataURL("image/jpeg", 0.9);
      fotosDiaTemporal.push({
        data: fotoSelladaBase64,
        enviadoRedes: false,
        fechaCaptura: ahora.toISOString()
      });
      renderGaleriaMiniaturas(dayNum);
      event.target.value = "";
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function renderGaleriaMiniaturas(dayNum) {
  const galeria = document.getElementById(`galeria-fotos-${dayNum}`);
  if (!galeria) return;
  galeria.innerHTML = "";
  fotosDiaTemporal.forEach((fotoObj, index) => {
    const fotoSrc = typeof fotoObj === "string" ? fotoObj : fotoObj.data;
    const contenedorMini = document.createElement("div");
    contenedorMini.style.cssText = "position: relative; width: 75px; height: 75px; border-radius: 6px; overflow: hidden; border: 2px solid #BF956E; cursor: pointer; background: #000;";
    contenedorMini.innerHTML = `
      <img src="${fotoSrc}" onclick="verFotoGrande('${fotoSrc}')" style="width: 100%; height: 100%; object-fit: cover;" title="Tocar para ampliar">
      <button type="button" onclick="event.stopPropagation(); eliminarFotoTemporal(${dayNum}, ${index})" style="position: absolute; top: 2px; right: 2px; background: rgba(220,38,38,0.9); color: white; border: none; border-radius: 50%; width: 22px; height: 22px; font-size: 11px; cursor: pointer; font-weight: bold; display: flex; align-items: center; justify-content: center;" title="Eliminar foto">✕</button>
    `;
    galeria.appendChild(contenedorMini);
  });
}
function verFotoGrande(base64Url) {
  abrirVisorFoto("Vista Previa de Evidencia", base64Url);
}
function eliminarFotoTemporal(dayNum, index) {
  fotosDiaTemporal.splice(index, 1);
  renderGaleriaMiniaturas(dayNum);
}
function setNow(fieldId) {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const inputElem = document.getElementById(fieldId);
  if (inputElem) {
    inputElem.value = `${hours}:${minutes}`;
    const parts = fieldId.split("-");
    if (parts.length >= 3) {
      calculateHours(parts[2]);
    }
  }
}
function calculateHours(dayNum) {
  const hini = document.getElementById(`hini-day-${dayNum}`).value;
  const hfin = document.getElementById(`hfin-day-${dayNum}`).value;
  const display = document.getElementById(`hours-display-${dayNum}`);
  let hours = 0.0;
  if (hini && hfin) {
    const [h1, m1] = hini.split(":").map(Number);
    const [h2, m2] = hfin.split(":").map(Number);
    let diff = (h2 * 60 + m2) - (h1 * 60 + m1);
    if (diff < 0) diff += 24 * 60;
    hours = (diff / 60).toFixed(1);
  }
  if (display) {
    display.dataset.hours = hours;
    display.innerText = `${hours} Horas`;
  }
}
function saveDayRecord(dayNum) {
  const savedTasksCheck = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const tareaActual = savedTasksCheck.find((t) => String(t.id) === String(currentActiveTaskId));
  if (tareaActual && tareaActual.estado === "cancelada") {
    alert("Tarea cancelada. No se puede guardar información en esta tarea.");
    closeWizard();
    return;
  }
  const dir = document.getElementById(`dir-day-${dayNum}`).value;
  const desc = document.getElementById(`desc-day-${dayNum}`).value;
  const grua = document.getElementById(`grua-day-${dayNum}`).value;
  const op = document.getElementById(`op-day-${dayNum}`).value;
  const ap = document.getElementById(`ap-day-${dayNum}`).value;
  const hini = document.getElementById(`hini-day-${dayNum}`).value;
  const hfin = document.getElementById(`hfin-day-${dayNum}`).value;
  const kmini = document.getElementById(`kmini-day-${dayNum}`).value;
  const kmfin = document.getElementById(`kmfin-day-${dayNum}`).value;
  const combi = document.getElementById(`combi-day-${dayNum}`)?.value || "";
  const combf = document.getElementById(`combf-day-${dayNum}`)?.value || "";
  const ureai = document.getElementById(`ureai-day-${dayNum}`)?.value || "";
  const ureaf = document.getElementById(`ureaf-day-${dayNum}`)?.value || "";
  const observaciones = document.getElementById(`obs-day-${dayNum}`).value || "Sin novedades";
  if (!dir || !desc || !grua || !op || !ap || !hini || !hfin || !kmini || !kmfin) {
    alert("Por favor complete todos los campos obligatorios (*)");
    return;
  }
  if (fotosDiaTemporal.length === 0) {
    alert("⚠️ ¡Atención! Debe tomar o adjuntar al menos una foto de evidencia para este día.");
    return;
  }
  const hoursDisplay = document.getElementById(`hours-display-${dayNum}`);
  const hoursWorked = hoursDisplay && hoursDisplay.dataset.hours ? parseFloat(hoursDisplay.dataset.hours) : 0.0;
  const cantidadFotosGuardadas = fotosDiaTemporal.length;
  const dayData = {
    dayNum,
    fechaRegistro: obtenerFechaLocalYYYYMMDD(),
    direccion: dir,
    labor: desc,
    grua,
    operador: op,
    aparejador: ap,
    horaInicio: hini,
    horaFin: hfin,
    kmInicial: kmini,
    kmFinal: kmfin,
    combustibleInicial: combi,
    combustibleFinal: combf,
    ureaInicial: ureai,
    ureaFinal: ureaf,
    horasTrabajadas: hoursWorked,
    observaciones,
    tieneEvidenciaFotografica: true,
    fotosLista: [...fotosDiaTemporal]
  };
  currentDaysData.push(dayData);
  sincronizarAvanceEnSegundoPlano();
  renderDaysAccordion();
  document.getElementById("daysContainer").innerHTML = "";
  alert(`Día #${dayNum} guardado correctamente con ${cantidadFotosGuardadas} foto(s) de evidencia.`);
  fotosDiaTemporal = [];
}
function sincronizarAvanceEnSegundoPlano() {
  let savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const totalHoursSum = currentDaysData.reduce((acc, day) => acc + (day.horasTrabajadas || 0), 0);
  savedTasks = savedTasks.map((t) => {
    if (String(t.id) === String(currentActiveTaskId)) {
      return {
        ...t,
        estado: t.estado === "cancelada" ? "cancelada" : "en_proceso",
        totalDias: currentDaysData.length,
        totalHoras: totalHoursSum.toFixed(1),
        diasDetalle: currentDaysData,
        fechaActualizacion: new Date().toISOString()
      };
    }
    return t;
  });
  localStorage.setItem("ayax_tasks_db", JSON.stringify(savedTasks));
}
function renderDaysAccordion() {
  const container = document.getElementById("daysListContainer");
  if (!container) return;
  container.innerHTML = "";
  currentDaysData.forEach((day) => {
    const details = document.createElement("details");
    details.className = "day-accordion";
    details.style.cssText = "background: #f8f9fa; border: 1px solid #DDC9B8; border-radius: 8px; margin-bottom: 10px; overflow: hidden;";
    const summary = document.createElement("summary");
    summary.style.cssText = "background: #ffffff; padding: 12px 16px; font-weight: 600; color: #040B5D; cursor: pointer; display: flex; justify-content: space-between; align-items: center;";
    summary.innerHTML = `<span>Día #${day.dayNum} - ${day.grua} (${day.horasTrabajadas} hrs)</span> <span class="flecha-acordeon" style="font-size: 12px; color: #BF956E;">Ver detalle ▾</span>`;
    const content = document.createElement("div");
    content.style.cssText = "padding: 15px; background: #ffffff; border-top: 1px solid #DDC9B8; font-size: 0.85rem; color: #333;";
    content.innerHTML = `
      <p><strong>Labor:</strong> ${day.labor}</p>
      <p><strong>Ubicación:</strong> ${day.direccion}</p>
      <p><strong>Operador:</strong> ${day.operador} | <strong>Aparejador:</strong> ${day.aparejador}</p>
      <p><strong>Horario:</strong> ${day.horaInicio} - ${day.horaFin} (${day.horasTrabajadas} Horas)</p>
      <p style="color: #27ae60; font-weight: bold; margin-top: 5px;">📷 ${day.fotosLista ? day.fotosLista.length : 0} Evidencia(s) Fotográfica(s) Registrada(s)</p>
    `;
    details.appendChild(summary);
    details.appendChild(content);
    container.appendChild(details);
  });
}
// ==========================================
// FIRMAS, CIERRE Y REPORTE PDF DE TAREAS
// ==========================================
async function goToSignSection() {
  if (currentDaysData.length === 0) {
    alert("Por favor guarde al menos un día de trabajo antes de continuar a firmas.");
    return;
  }
  const totalFotosTotal = currentDaysData.reduce((acc, day) => acc + (day.fotosLista ? day.fotosLista.length : 0), 0);
  if (totalFotosTotal === 0) {
    alert("⚠️ ¡Atención! No puede finalizar ni pasar a firmas sin al menos una foto de evidencia registrada en la tarea.");
    return;
  }
  const btnFinalizar = document.getElementById("btnGoToSign") || document.querySelector('#secWizard .btn-primary[onclick*="goToSignSection"]');
  const textoOriginal = btnFinalizar ? btnFinalizar.innerText : "Firmar y Finalizar";
  if (btnFinalizar) {
    btnFinalizar.disabled = true;
    btnFinalizar.innerText = "Subiendo evidencias a Drive...";
  }
  try {
    let huboFalloSubida = false;
    for (let dIdx = 0; dIdx < currentDaysData.length; dIdx++) {
      const day = currentDaysData[dIdx];
      if (!Array.isArray(day.fotosLista) || day.fotosLista.length === 0) continue;
      for (let fIdx = 0; fIdx < day.fotosLista.length; fIdx++) {
        const item = day.fotosLista[fIdx];
        const base64 = typeof item === "string" ? item : item?.data;
        if (typeof base64 === "string" && base64.startsWith("data:image/")) {
          const nombreArchivo = `Evidencia_${currentActiveTaskId}_Dia${day.dayNum}_${fIdx + 1}_${Date.now()}.jpg`;
          const urlSubida = await subirImagenADrive(base64, nombreArchivo);
          if (urlSubida) {
            day.fotosLista[fIdx] = typeof item === "string"
              ? { data: urlSubida, driveUrl: urlSubida }
              : { ...item, data: urlSubida, driveUrl: urlSubida };
          } else {
            huboFalloSubida = true;
          }
        }
      }
    }
    sincronizarAvanceEnSegundoPlano();
    if (huboFalloSubida) {
      alert("Aviso: Algunas fotos no se pudieron subir a Drive en este momento, pero quedaron guardadas localmente para reintentar.");
    }
  } finally {
    if (btnFinalizar) {
      btnFinalizar.disabled = false;
      btnFinalizar.innerText = textoOriginal;
    }
  }
  document.getElementById("secWizard").classList.add("hidden");
  document.getElementById("secSignatures").classList.remove("hidden");
  document.getElementById("secReporte").classList.add("hidden");
}
function clearCanvas(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (canvas) {
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
  }
}
function isCanvasEmpty(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return true;
  const ctx = canvas.getContext("2d");
  const pixelBuffer = new Uint32Array(ctx.getImageData(0, 0, canvas.width, canvas.height).data.buffer);
  return !pixelBuffer.some((color) => color !== 0);
}
function completeTask() {
  if (isCanvasEmpty("sigClient") || isCanvasEmpty("sigOperator")) {
    alert("Ambas firmas (Cliente y Operador) son obligatorias para cerrar la tarea.");
    return;
  }
  const totalHoursSum = currentDaysData.reduce((acc, day) => acc + (day.horasTrabajadas || 0), 0);
  const sigClientUrl = document.getElementById("sigClient").toDataURL();
  const sigOperatorUrl = document.getElementById("sigOperator").toDataURL();
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const updatedTasks = savedTasks.map((t) => {
    if (String(t.id) === String(currentActiveTaskId)) {
      return {
        ...t,
        estado: "finalizada",
        fechaFinalizacion: new Date().toISOString(),
        totalDias: currentDaysData.length,
        totalHoras: totalHoursSum.toFixed(1),
        diasDetalle: currentDaysData,
        firmaCliente: sigClientUrl,
        firmaOperador: sigOperatorUrl,
        descargadoRedes: false
      };
    }
    return t;
  });
  localStorage.setItem("ayax_tasks_db", JSON.stringify(updatedTasks));
  document.getElementById("secSignatures").classList.add("hidden");
  const secReporte = document.getElementById("secReporte");
  secReporte.classList.remove("hidden");
  const reportContent = document.getElementById("reportContent");
  reportContent.innerHTML = `
    <div style="background: #f0fdf4; border: 2px solid #27ae60; padding: 15px; border-radius: 8px; margin-bottom: 15px; color: #166534;">
      <h3>¡Tarea ${currentActiveTaskId} Finalizada y Sincronizada!</h3>
      <p>Se ha generado el reporte oficial de control operativo con ${currentDaysData.length} día(s) trabajado(s) y ${totalHoursSum.toFixed(1)} horas totales.</p>
      <p style="font-size: 0.8rem; margin-top: 6px; color: #0369a1;">📸 Evidencias fotográficas listas para el área de Redes.</p>
    </div>
  `;
}
function returnToHomeFromReport() {
  document.getElementById("secReporte").classList.add("hidden");
  document.getElementById("mainNavTabs").classList.remove("hidden");
  document.getElementById("secPendientes").classList.remove("hidden");
  renderTasks();
}
function purgeSyncedTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const filteredTasks = savedTasks.filter((task) => {
    if (task.estado === "finalizada") {
      const taskDate = new Date(task.fechaFinalizacion || task.fechaCreacion || Date.now());
      return (taskDate.getMonth() === currentMonth && taskDate.getFullYear() === currentYear);
    }
    return true;
  });
  localStorage.setItem("ayax_tasks_db", JSON.stringify(filteredTasks));
}
function generatePDFReport() {
  const startDateInput = document.getElementById("pdfStartDate") ? document.getElementById("pdfStartDate").value : "";
  const endDateInput = document.getElementById("pdfEndDate") ? document.getElementById("pdfEndDate").value : "";
  if (!startDateInput || !endDateInput) {
    alert("⚠️ Por favor seleccione tanto la Fecha Inicial como la Fecha Final para generar el reporte PDF.");
    return;
  }
  const start = new Date(startDateInput + "T00:00:00");
  const end = new Date(endDateInput + "T23:59:59");
  if (start > end) {
    alert("⚠️ La Fecha Inicial no puede ser mayor que la Fecha Final.");
    return;
  }
  const savedTasks = JSON.parse(localStorage.getItem("ayax_tasks_db") || "[]");
  const tasksInRange = savedTasks.filter((task) => {
    if (task.estado === "finalizada") {
      const taskDate = new Date(task.fechaFinalizacion || task.fechaCreacion || Date.now());
      return taskDate >= start && taskDate <= end;
    }
    return false;
  });
  if (tasksInRange.length === 0) {
    alert("ℹ️ No se encontraron tareas finalizadas dentro del rango de fechas seleccionado.");
    return;
  }
  const pdfTemplate = document.createElement("div");
  pdfTemplate.style.cssText = "padding: 25px; font-family: sans-serif; color: #040B5D; background: #fff;";
  let htmlContent = `
    <div style="border-bottom: 3px solid #BF956E; padding-bottom: 15px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h1 style="margin: 0; font-size: 20px; color: #040B5D;">REPORTE OFICIAL DE OPERACIONES - AYAX GRÚAS</h1>
        <p style="margin: 5px 0 0 0; font-size: 12px; color: #666;">Periodo del Reporte: <strong>${startDateInput}</strong> al <strong>${endDateInput}</strong></p>
      </div>
      <div style="text-align: right; font-size: 11px; color: #BF956E; font-weight: bold;">
        CONTROL OPERATIVO<br>SISTEMA INTEGRADO
      </div>
    </div>
  `;
  tasksInRange.forEach((task) => {
    htmlContent += `
      <div style="border: 1px solid #DDC9B8; border-radius: 8px; padding: 15px; margin-bottom: 20px; page-break-inside: avoid;">
        <div style="background: #f8f9fa; padding: 10px; border-radius: 6px; margin-bottom: 12px; border-left: 5px solid #040B5D;">
          <h3 style="margin: 0; font-size: 15px; color: #040B5D;">Tarea / Servicio: ${task.id} - ${task.cliente}</h3>
          <p style="margin: 4px 0 0 0; font-size: 11px; color: #444;">Fecha Finalización: ${new Date(task.fechaFinalizacion).toLocaleDateString()} | Total Días: ${task.totalDias || 1} | <strong>Total Horas: ${task.totalHoras || 0.0} hrs</strong></p>
        </div>
    `;
    if (task.diasDetalle && task.diasDetalle.length > 0) {
      task.diasDetalle.forEach((day) => {
        htmlContent += `
          <div style="border-top: 1px dashed #ccc; padding-top: 10px; margin-top: 10px; font-size: 11px;">
            <p style="margin: 0 0 4px 0; font-weight: bold; color: #040B5D;">Día #${day.dayNum} - Vehículo/Grúa: ${day.grua} (${day.horasTrabajadas} hrs)</p>
            <p style="margin: 0 0 4px 0;"><strong>Labor:</strong> ${day.labor} | <strong>Ubicación:</strong> ${day.direccion}</p>
            <p style="margin: 0 0 4px 0;"><strong>Operador:</strong> ${day.operador} | <strong>Aparejador:</strong> ${day.aparejador}</p>
            <p style="margin: 0 0 4px 0;"><strong>Horario:</strong> ${day.horaInicio} a ${day.horaFin} | <strong>Km/Hr:</strong> ${day.kmInicial} - ${day.kmFinal}</p>
            <p style="margin: 0 0 8px 0;"><strong>Novedades:</strong> ${day.observaciones || "Ninguna"}</p>
          </div>
        `;
        if (day.fotosLista && day.fotosLista.length > 0) {
          htmlContent += `<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; margin-bottom: 10px;">`;
          day.fotosLista.forEach((fotoObj, fIdx) => {
            const fotoSrc = typeof fotoObj === "string" ? fotoObj : (fotoObj.driveUrl || fotoObj.data);
            if (fotoSrc) {
              htmlContent += `
                <div style="width: 140px; text-align: center; border: 1px solid #eee; padding: 4px; border-radius: 4px;">
                  <img src="${fotoSrc}" style="width: 100%; height: 95px; object-fit: cover; border-radius: 3px;">
                  <span style="font-size: 9px; color: #666; display: block; margin-top: 3px;">Evidencia ${fIdx + 1}</span>
                </div>
              `;
            }
          });
          htmlContent += `</div>`;
        }
      });
    }
    htmlContent += `
      <div style="display: flex; justify-content: space-around; margin-top: 15px; padding-top: 10px; border-top: 1px solid #eee; text-align: center;">
        <div>
          ${task.firmaCliente ? `<img src="${task.firmaCliente}" style="height: 45px; display: block; margin: 0 auto 4px auto;">` : `<div style="height: 45px;"></div>`}
          <div style="border-top: 1px solid #333; width: 140px; font-size: 10px; padding-top: 3px;">Firma Cliente</div>
        </div>
        <div>
          ${task.firmaOperador ? `<img src="${task.firmaOperador}" style="height: 45px; display: block; margin: 0 auto 4px auto;">` : `<div style="height: 45px;"></div>`}
          <div style="border-top: 1px solid #333; width: 140px; font-size: 10px; padding-top: 3px;">Firma Operador</div>
        </div>
      </div>
    </div>`;
  });
  pdfTemplate.innerHTML = htmlContent;
  const opt = {
    margin: 10,
    filename: `Reporte_Ayax_${startDateInput}_a_${endDateInput}.pdf`,
    image: { type: "jpeg", quality: 0.92 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  };
  if (typeof html2pdf !== "undefined") {
    html2pdf().set(opt).from(pdfTemplate).save();
  } else {
    alert("La librería html2pdf no está disponible en este momento.");
  }
}
// ==========================================
// SINCRONIZACIÓN CON NEON (POSTGRESQL) Y DRIVE
// ==========================================
async function ejecutarGuardadoJornadaEnNube(jornada) {
  if (!jornada || !jornada.id) return;

  let jornadaConFotos = { ...jornada };

  if (navigator.onLine) {
    try {
      jornadaConFotos = await resolverFotosJornadaParaDrive(jornada);

      // No permitir que una subida iniciada desde una apertura antigua
      // sobrescriba el cierre más reciente guardado en el dispositivo.
      const dbLocal = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
      const idxLocal = dbLocal.findIndex((item) => String(item.id) === String(jornada.id));

      if (idxLocal !== -1) {
        const actual = dbLocal[idxLocal];
        const fusionada = { ...jornadaConFotos, ...actual };

        // Incorporar URL de Drive solo si la foto local sigue siendo
        // exactamente la misma que se envió a subir.
        ["fotoInicio", "fotoFin"].forEach((campo) => {
          if (
            actual[campo] === jornada[campo] &&
            jornadaConFotos[campo] &&
            jornadaConFotos[campo] !== jornada[campo]
          ) {
            fusionada[campo] = jornadaConFotos[campo];
          }
        });

        if (Array.isArray(actual.fotosNovedades) && Array.isArray(jornadaConFotos.fotosNovedades)) {
          fusionada.fotosNovedades = actual.fotosNovedades.map((foto, i) => {
            const original = jornada.fotosNovedades?.[i];
            const subida = jornadaConFotos.fotosNovedades[i];
            return foto === original && subida ? subida : foto;
          });
        }

        dbLocal[idxLocal] = fusionada;
        localStorage.setItem("ayax_jornadas_db", JSON.stringify(dbLocal));
        jornadaConFotos = fusionada;
      }
    } catch (errDrive) {
      console.warn("Error resolviendo fotos hacia Drive; se conserva la copia local:", errDrive);
    }
  }

  if (!navigator.onLine) return;

  const payload = prepararPayloadLigeroParaNeon(jornadaConFotos);

  try {
    const resp = await fetch("/api/jornadas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      console.warn("Neon no confirmó el guardado de la jornada:", resp.status);
      return;
    }

    // Solo retirar de la cola si el servidor recibió el estado que sigue
    // vigente localmente. Un POST viejo de apertura no puede limpiar la cola
    // de un cierre que ya se guardó después.
    const dbFinal = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
    const vigente = dbFinal.find((item) => String(item.id) === String(jornada.id));

    if (
      vigente &&
      vigente.estado === payload.estado &&
      String(vigente.horaFin || "") === String(payload.horaFin || "") &&
      String(vigente.fechaCierreLocal || "") === String(payload.fechaCierreLocal || "")
    ) {
      desmarcarJornadaPendienteSync(jornada.id);
    }
  } catch (err) {
    console.warn("Sin red o error al sincronizar jornada con Neon:", err);
  }
}

async function guardarJornadaEnNube(jornada) {
  if (!jornada || !jornada.id) return;

  const id = String(jornada.id);
  marcarJornadaPendienteSync(id);

  // Serializar los envíos por jornada: primero termina la apertura y después
  // se envía el cierre, evitando que una petición antigua llegue de última.
  const anterior = colaSyncJornadas.get(id) || Promise.resolve();
  const trabajo = anterior
    .catch(() => {})
    .then(() => ejecutarGuardadoJornadaEnNube(jornada));

  colaSyncJornadas.set(id, trabajo);

  try {
    await trabajo;
  } finally {
    if (colaSyncJornadas.get(id) === trabajo) {
      colaSyncJornadas.delete(id);
    }
  }
}
async function subirJornadasPendientes() {
  if (!navigator.onLine) return;
  const dbLocal = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
  if (!dbLocal.length) return;
  const pendientesIds = new Set(obtenerPendientesSyncIds());
  const aSincronizar = dbLocal.filter(
    (j) => pendientesIds.has(String(j.id)) || (j.estado === "cerrada" && !esUrlRemotaDrive(j.fotoFin))
  );
  for (const j of aSincronizar) {
    await guardarJornadaEnNube(j);
  }
}
function normalizarJornadaRemota(j) {
  // Neon/PostgreSQL devuelve columnas en snake_case; la app trabaja en camelCase.
  // Aceptamos ambos formatos para no romper datos locales ni registros antiguos.
  const fechaRaw = j.fecha || j.fecha_jornada || "";
  const fechaStr = fechaRaw ? String(fechaRaw).slice(0, 10) : obtenerFechaLocalYYYYMMDD();
  const horaInicio = j.horaInicio ?? j.hora_inicio ?? "";
  const horaFin = j.horaFin ?? j.hora_fin ?? null;
  const empleadoIdRaw = j.empleadoId ?? j.empleado_id ?? j.phone ?? "";
  const empleadoNombre = j.empleadoNombre ?? j.empleado_nombre ?? j.nombre_empleado ?? j.nombre ?? "";
  const almuerzoMin = Number(j.almuerzoMin ?? j.almuerzo_min ?? j.calculo?.descansoMinutos ?? 0) || 0;
  const salario = Number(j.salario) > 0 ? Number(j.salario) : SALARIO_BASE_DEFAULT;
  const calculoRaw = j.calculo ?? j.calculo_jornada ?? null;
  const calculoObj = typeof calculoRaw === "string"
    ? (() => { try { return JSON.parse(calculoRaw); } catch (_) { return null; } })()
    : calculoRaw;
  const estado = j.estado || "abierta";
  const calculoNorm = estado === "cerrada" && horaInicio && horaFin
    ? (calculoObj || calcularJornadaLaboral(fechaStr, horaInicio, horaFin, almuerzoMin, salario))
    : (calculoObj || null);

  return {
    ...j,
    id: String(j.id ?? j.jornada_id ?? ""),
    empleadoId: String(empleadoIdRaw),
    empleadoNombre: String(empleadoNombre || empleadoIdRaw || "Empleado"),
    salario,
    fecha: fechaStr,
    mesClave: j.mesClave ?? j.mes_clave ?? obtenerClaveMes(fechaStr),
    cliente: j.cliente ?? "",
    direccion: j.direccion ?? "",
    direccionFin: j.direccionFin ?? j.direccion_fin ?? null,
    horaInicio,
    horaFin,
    almuerzoMin,
    observaciones: j.observaciones ?? "",
    estado,
    fotoInicio: normalizarUrlMedia(j.fotoInicio ?? j.foto_inicio ?? ""),
    fotoFin: normalizarUrlMedia(j.fotoFin ?? j.foto_fin ?? ""),
    fotosNovedades: Array.isArray(j.fotosNovedades ?? j.fotos_novedades)
      ? (j.fotosNovedades ?? j.fotos_novedades).map(normalizarUrlMedia)
      : [],
    calculo: calculoNorm
  };
}
async function sincronizarJornadasDesdeNube(callbackRender) {
  if (!navigator.onLine) {
    if (typeof callbackRender === "function") callbackRender();
    return;
  }
  await subirJornadasPendientes();
  try {
    const resp = await fetch("/api/jornadas");
    if (!resp.ok) {
      if (typeof callbackRender === "function") callbackRender();
      return;
    }
    const remotas = await resp.json();
    if (!Array.isArray(remotas)) {
      if (typeof callbackRender === "function") callbackRender();
      return;
    }
    const localActual = JSON.parse(localStorage.getItem("ayax_jornadas_db") || "[]");
    const pendientesIds = new Set(obtenerPendientesSyncIds());
    const mapaLocal = new Map(localActual.map((item) => [String(item.id), item]));
    const mapaCombinado = new Map();
    remotas.forEach((rawRemota) => {
      const r = normalizarJornadaRemota(rawRemota);
      const loc = mapaLocal.get(String(r.id));
      const fotoInicioFinal = esUrlRemotaDrive(r.fotoInicio)
        ? r.fotoInicio
        : (loc?.fotoInicio || r.fotoInicio || "");
      const fotoFinFinal = esUrlRemotaDrive(r.fotoFin)
        ? r.fotoFin
        : (loc?.fotoFin || r.fotoFin || "");
      const novedadesFinal = (Array.isArray(r.fotosNovedades) && r.fotosNovedades.some(esUrlRemotaDrive))
        ? r.fotosNovedades
        : (loc?.fotosNovedades?.length ? loc.fotosNovedades : (r.fotosNovedades || []));
      const conservarCierreLocal = loc?.estado === "cerrada" && r.estado !== "cerrada";
      mapaCombinado.set(String(r.id), {
        ...(conservarCierreLocal ? r : loc),
        ...(conservarCierreLocal ? loc : r),
        fotoInicio: fotoInicioFinal,
        fotoFin: fotoFinFinal,
        fotosNovedades: novedadesFinal
      });
    });
    localActual.forEach((loc) => {
      const idStr = String(loc.id);
      if (pendientesIds.has(idStr) || !mapaCombinado.has(idStr)) {
        mapaCombinado.set(idStr, loc);
      }
    });
    const combinadas = Array.from(mapaCombinado.values());
    recalcularCalculosJornadas(combinadas);
    localStorage.setItem("ayax_jornadas_db", JSON.stringify(combinadas));

    // Si el recálculo semanal modifica jornadas que ya estaban en Neon,
    // enviar únicamente esos cálculos actualizados para mantener ambos lados iguales.
    const remotasPorId = new Map(remotas.map((item) => [String(item.id), item]));
    const actualizacionesCalculo = combinadas.filter((j) => {
      if (j.estado !== "cerrada" || !j.calculo) return false;
      const remota = remotasPorId.get(String(j.id));
      if (!remota) return false;
      const calculoRemoto = remota.calculo ?? remota.calculo_jornada ?? null;
      let calculoPrevio = calculoRemoto;
      if (typeof calculoPrevio === "string") {
        try { calculoPrevio = JSON.parse(calculoPrevio); } catch (_) { calculoPrevio = null; }
      }
      return JSON.stringify(calculoPrevio || {}) !== JSON.stringify(j.calculo || {});
    });
    for (const jornadaActualizada of actualizacionesCalculo) {
      await guardarJornadaEnNube(jornadaActualizada);
    }
  } catch (err) {
    console.warn("Error al consultar /api/jornadas:", err);
  }
  if (typeof callbackRender === "function") {
    callbackRender();
  }
}
