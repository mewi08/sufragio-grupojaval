/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('elecciones', (t) => {
    t.increments('id').primary();
    t.integer('idcomite').unsigned().notNullable().references('id').inTable('comites').onDelete('RESTRICT');
    t.string('descripcion', 255).notNullable();
    t.date('fecha').notNullable();
    t.time('hora_inicio').notNullable();
    t.time('hora_fin').notNullable();
    t.timestamps(true, true);
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("elecciones");
};
