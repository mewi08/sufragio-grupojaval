/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("propuestas", (t) => {
    t.increments("id").primary();
    t.integer("idcandidato").unsigned().notNullable().references("id").inTable("candidatos").onDelete("RESTRICT");
    t.string("descripcion").notNullable();
    t.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("propuestas");
};
