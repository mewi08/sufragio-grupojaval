const db = require("../../shared/config/db");
const { httpError } = require("../../shared/utils/response");
const { requireFields, checkTrabajador } = require("../../shared/utils/validators");
const { pick } = require("../../shared/utils/sanitize");

const allowedFields = [
  "nombres",
  "ape_paterno",
  "ape_materno",
  "dni",
  "genero",
  "fecha_nacimiento",
  "tipo_contrato",
];

const baseQuery = () => db("trabajadores").select("id", ...allowedFields);

exports.list = () =>
  baseQuery().orderBy("ape_paterno").orderBy("ape_materno").orderBy("nombres");

exports.get = async (id) => {
  const row = await baseQuery().where({ id }).first();
  if (!row) throw httpError(404, "Trabajador no encontrado");
  return row;
};

exports.findWorkerByDni = async (dni) => {
  const row = await db("trabajadores")
    .select(
      "id", db.raw("CONCAT(nombres, ' ', ape_paterno, ' ', ape_materno) AS nombre")
    )
    .where({ dni })
    .first();

  if (!row) throw httpError(404, "DNI no encontrado");
  return row;
};


exports.create = async (data) => {
  if (!data) throw httpError(400, "Datos inválidos");
  const cleanData = pick(data, allowedFields);
  requireFields(cleanData, allowedFields);
  checkTrabajador(cleanData);

  const existing = await db("trabajadores").where({ dni: cleanData.dni }).first();
  if(existing) throw httpError(409, "El DNI ya fue registrado");

  const [id] = await db("trabajadores").insert(cleanData);
  return { id };
};

exports.update = async (id, data) => {
  if (!data) throw httpError(400, "Datos inválidos");
  const cleanData = pick(data, allowedFields);
  requireFields(cleanData, allowedFields);
  checkTrabajador(cleanData);

  const existing = await db("trabajadores").where({ dni: cleanData.dni }).whereNot({ id }).first();
  if (existing) throw httpError(409, "El DNI ya fue registrado por otro trabajador");

  const num = await db("trabajadores").where({ id }).update(cleanData);
  if (!num) throw httpError(404, "Trabajador no encontrado");
};

exports.remove = async (id) => {
  const num = await db("trabajadores").where({ id }).del();
  if (!num) throw httpError(404, "Trabajador no encontrado");
};
