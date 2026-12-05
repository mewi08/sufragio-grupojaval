const db = require("../../shared/config/db");
const { httpError } = require("../../shared/utils/response");

const baseQuery = (idcomite) =>
  db("candidatos as c")
    .select(
      "c.id",
      db.raw(
        "CONCAT(t.nombres, ' ', t.ape_paterno, ' ', t.ape_materno) AS candidato",
      ),
      "c.slogan",
    )
    .join("trabajadores as t", "t.id", "c.idtrabajador")
    .join("elecciones as e", "e.id", "c.ideleccion")
    .where({ "e.idcomite": idcomite });

const getCurrentDateTime = () => {
  const ahora = new Date();

  return {
    fechaHoy: ahora.toLocaleDateString("en-CA"),
    horaHoy: ahora.toLocaleTimeString("es-PE", { hour12: false }),
  };
};

exports.getCandidates = async (idcomite) => {
  const candidatos = await baseQuery(idcomite);
  const propuestas = await db("candidatos as c")
    .join("propuestas as p", "p.idcandidato", "c.id")
    .join("elecciones as e", "e.id", "c.ideleccion")
    .select("c.id as idcandidato", "p.id", "p.descripcion");

  if (candidatos.length === 0) throw httpError(404, "No hay candidatos"); 

  const rows = {};
  candidatos.forEach((row) => {
    rows[row.id] = {
      candidato: row.candidato,
      slogan: row.slogan,
      propuestas: propuestas
        .filter((p) => p.idcandidato === row.id)
        .map((p) => ({
          id: p.id,
          descripcion: p.descripcion,
        })),
    };
  });

  return rows;
};

exports.getElectionResults = async (idcomite) => {
  const rows = await baseQuery(idcomite)
    .count("* as votos")
    .leftJoin("sufragios as s", "s.idcandidato", "c.id")
    .groupBy("c.id")
    .orderBy("votos", "desc");
  
  if(rows.length === 0) throw httpError(404, "No hay resultados por el momento");

  return rows;
};

exports.getActiveElections = async () => {
  const { fechaHoy, horaHoy } = getCurrentDateTime();

  const rows = await db("elecciones")
    .whereRaw("DATE(fecha) = ?", [fechaHoy])
    .where("hora_inicio", "<=", horaHoy)
    .where("hora_fin", ">=", horaHoy);

  if(rows.length === 0) throw httpError(404, "No hay comicios activos");

  return rows;
};

exports.registerVote = async (data) => {
  if (!data) throw httpError("Datos inválidos");
  const { dni, idcandidato } = data;
  const { fechaHoy, horaHoy } = getCurrentDateTime();

  return db.transaction(async (trx) => {
    const [idtrabajador] = await trx("trabajadores").where({ dni }).pluck("id");
    const [ideleccion] = await trx("candidatos").where({ id: idcandidato }).pluck("ideleccion");
    
    const { fecha, hora_inicio, hora_fin } = await trx("elecciones")
      .select(
        trx.raw("DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha"),
        "hora_inicio",
        "hora_fin",
      ).where({ id: ideleccion }).first();

    const participacion = await trx("participaciones").where({ ideleccion, idtrabajador }).first();
    const comicioNoDisponible = fecha !== fechaHoy || horaHoy < hora_inicio || horaHoy > hora_fin;

    if (comicioNoDisponible)
      throw httpError(409, "No puedes acceder al comicio");

    if (participacion)
      throw httpError(409, "Ya has participado en esta elección");

    await trx("participaciones").insert({
      ideleccion,
      idtrabajador,
      fecha: fechaHoy,
    });

    await trx("sufragios").insert({ idcandidato });
  });
};
