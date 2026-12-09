/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("trabajadores", (t) => {
    t.increments("id").primary();
    t.string("nombres", 100).notNullable();
    t.string("ape_paterno", 60).notNullable();
    t.string("ape_materno", 60).notNullable();
    t.string("dni", 8).notNullable().unique();
    t.enu("genero", ["f", "m"]).notNullable();
    t.date("fecha_nacimiento").notNullable();
    t.enu("tipo_contrato", ["directo", "tercero"]).notNullable();
    t.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("trabajadores");
};
