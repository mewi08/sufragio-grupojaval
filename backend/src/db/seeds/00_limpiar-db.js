/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  const tablas = [
    "sufragios",
    "participaciones",
    "propuestas",
    "candidatos",
    "elecciones",
    "trabajadores",
    "comites",
  ];

  for (let tabla of tablas) {
    await knex(tabla).del();
  }
};
