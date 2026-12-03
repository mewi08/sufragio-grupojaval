const { httpError } = require("./response");

exports.requireFields = (body = {}, fields) => {
  const missing = fields.filter(
    (f) => body[f] == null || String(body[f]).trim() === "",
  );
  if (missing.length)
    throw httpError(400, `Campos obligatorios: ${missing.join(", ")}`);
};
