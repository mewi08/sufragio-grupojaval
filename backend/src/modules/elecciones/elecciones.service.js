const db = require("../../shared/config/db");
const { httpError } = require("../../shared/utils/response");

const baseQuery = (ideleccion) =>
  db("candidatos as c")
    .select(
      "c.id",
      db.raw(
        "CONCAT(t.nombres, ' ', t.ape_paterno, ' ', t.ape_materno) AS candidato",
      ),
      "c.slogan",
    )
    .join("trabajadores as t", "t.id", "c.idtrabajador")
    .where({ "c.ideleccion": ideleccion });

const getCurrentDateTime = () => {
  const ahora = new Date();

  return {
    fechaHoy: ahora.toLocaleDateString("en-CA"),
    horaHoy: ahora.toLocaleTimeString("es-PE", { hour12: false }),
  };
};

const hasAlreadyVoted = async (idtrabajador, ideleccion, trx = db) => {
  const participacion = await trx("participaciones")
    .where({ idtrabajador, ideleccion })
    .first();

  if (participacion)
    throw httpError(409, "Ya has participado en esta elección");
};

exports.getCandidates = async (ideleccion) => {
  const candidatos = await baseQuery(ideleccion);

  if (candidatos.length === 0) throw httpError(404, "No hay candidatos");

  const ids = candidatos.map((c) => c.id);

  const propuestas = await db("propuestas")
    .whereIn("idcandidato", ids)
    .select("id", "idcandidato", "descripcion");

  return candidatos.map((c) => ({
    ...c,
    propuestas: propuestas
      .filter((p) => p.idcandidato === c.id)
      .map(({id, descripcion}) => ({ id, descripcion }))
  }));
};

exports.getElectionResults = async (ideleccion) => {
  const rows = await baseQuery(ideleccion)
    .select(db.raw("COUNT(s.id) AS votos"))
    .leftJoin("sufragios as s", "s.idcandidato", "c.id")
    .groupBy("c.id", "candidato", "c.slogan")
    .orderBy("votos", "desc");

  if (rows.length === 0)
    throw httpError(404, "No hay resultados por el momento");

  return rows;
};

exports.getElections = async () => {
  const rows = await db("elecciones")
    .select(
      "id",
      "descripcion",
      db.raw("DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha"),
      "hora_inicio",
      "hora_fin",
    )
    .orderBy("fecha", "desc");

  if (rows.length === 0) throw httpError(404, "No hay elecciones");

  return rows;
};

exports.getActiveElection = async (dni) => {
  const { fechaHoy, horaHoy } = getCurrentDateTime();
  const eleccion = await db("elecciones")
    .select(
      "id",
      "descripcion",
      db.raw("DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha"),
      "hora_inicio",
      "hora_fin",
    )
    .where({ fecha: fechaHoy })
    .where("hora_inicio", "<=", horaHoy)
    .where("hora_fin", ">=", horaHoy)
    .first();

  if (!eleccion) throw httpError(404, "No hay comicios activos");

  const [idtrabajador] = await db("trabajadores").where({ dni }).pluck("id");
  await hasAlreadyVoted(idtrabajador, eleccion.id);

  return eleccion;
};

exports.registerVote = async (data) => {
  if (!data) throw httpError(400, "Datos inválidos");
  const { dni, idcandidato } = data;
  const { fechaHoy, horaHoy } = getCurrentDateTime();

  return db.transaction(async (trx) => {
    const [idtrabajador] = await trx("trabajadores").where({ dni }).pluck("id");
    const [ideleccion] = await trx("candidatos")
      .where({ id: idcandidato })
      .pluck("ideleccion");

    if (!idtrabajador || !ideleccion)
      throw httpError(404, "Datos no encontrados");

    const { fecha, hora_inicio, hora_fin } = await trx("elecciones")
      .select(
        trx.raw("DATE_FORMAT(fecha, '%Y-%m-%d') AS fecha"),
        "hora_inicio",
        "hora_fin",
      )
      .where({ id: ideleccion })
      .first();

    await hasAlreadyVoted(idtrabajador, ideleccion, trx);

    const noDisponible = fecha !== fechaHoy || horaHoy < hora_inicio || horaHoy > hora_fin;

    if (noDisponible) throw httpError(409, "No puedes acceder al comicio");

    await trx("participaciones").insert({
      ideleccion,
      idtrabajador,
      fecha: fechaHoy,
    });

    await trx("sufragios").insert({ idcandidato });
  });
};
