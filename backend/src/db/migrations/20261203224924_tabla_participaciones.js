/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable("participaciones", (t) => {
    t.increments("id").primary();
    t.integer("idelecciones").unsigned().notNullable().references("id").inTable("elecciones").onDelete("RESTRICT");
    t.integer("idtrabajador").unsigned().notNullable().references("id").inTable("trabajadores").onDelete("RESTRICT");
    t.date("fecha").notNullable();
    t.timestamps(true, true);
    t.unique(["idelecciones", "idtrabajador"]);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists("participaciones");
};
