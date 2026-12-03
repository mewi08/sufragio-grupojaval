/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("sufragios", (t) => {
    t.increments("id").primary();
    t.integer("idcandidato").unsigned().notNullable().references("id").inTable("candidatos").onDelete("RESTRICT");
    t.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("sufragios");
};
