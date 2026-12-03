/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("comites").insert([
    { id: 1, nombre: "Comité Central" },
    { id: 2, nombre: "Comité de Seguridad" },
    { id: 3, nombre: "Comité de Bienestar" },
  ]);
};
