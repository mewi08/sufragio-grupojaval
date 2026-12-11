const { httpError } = require("./response");

exports.requireFields = (body = {}, fields) => {
  const missing = fields.filter(
    (f) => body[f] == null || String(body[f]).trim() === "",
  );
  if (missing.length)
    throw httpError(400, `Campos obligatorios: ${missing.join(", ")}`);
};

const TIPO_CONTRATOS = ["directo", "tercero"];
const GENEROS = ["f", "m"];
const EDAD_MINIMA = 18;
const EDAD_MAXIMA = 60;
const MINIMO_CARACTERES = 3;

function calcularEdad(fechaNacimiento, hoy = new Date()) {
  const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const aunNoCumple =
    hoy.getMonth() < nacimiento.getMonth() ||
    (hoy.getMonth() === nacimiento.getMonth() &&
      hoy.getDate() < nacimiento.getDate());

  return aunNoCumple ? edad - 1 : edad;
}

exports.checkTrabajador = (data) => {
  const {
    nombres,
    ape_paterno,
    ape_materno,
    dni,
    genero,
    fecha_nacimiento,
    tipo_contrato,
  } = data;

  const edad = calcularEdad(fecha_nacimiento);

  if (typeof dni !== "string" || !/^\d{8}$/.test(dni)) {
    throw httpError(400, "Número de dni inválido");
  }

  if (String(nombres ?? "").length < MINIMO_CARACTERES) {
    throw httpError(
      400,
      `El nombre debe tener al menos ${MINIMO_CARACTERES} caracteres`,
    );
  }

  if (String(ape_paterno ?? "").length < MINIMO_CARACTERES) {
    throw httpError(
      400,
      `El apellido paterno debe tener al menos ${MINIMO_CARACTERES} caracteres`,
    );
  }

  if (String(ape_materno ?? "").length < MINIMO_CARACTERES) {
    throw httpError(
      400,
      `El apellido materno debe tener al menos ${MINIMO_CARACTERES} caracteres`,
    );
  }

  if (!GENEROS.includes(genero)) {
    throw httpError(400, "El género es inválido");
  }

  if (Number.isNaN(edad)) {
    throw httpError(400, "La fecha de nacimiento no es válida");
  }

  if (edad < EDAD_MINIMA) {
    throw httpError(
      400,
      `El trabajador debe tener al menos ${EDAD_MINIMA} años`,
    );
  }

  if (edad > EDAD_MAXIMA) {
    throw httpError(
      400,
      `El trabajador no puede tener más de ${EDAD_MAXIMA} años`,
    );
  }

  if (!TIPO_CONTRATOS.includes(tipo_contrato)) {
    throw httpError(400, "El tipo de contrato es inválido");
  }
};
