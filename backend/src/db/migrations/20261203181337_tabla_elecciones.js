/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('elecciones', (t) => {
    t.increments('idelecciones').primary();
    t
      .integer('idcomite')
      .unsigned()
      .notNullable()
      .references('idcomite')
      .inTable('comites')
      .onDelete('RESTRICT');
    t.string('descripcion', 255).notNullable();
    t.date('fecha').notNullable();
    t.time('hora_inicio').notNullable();
    t.time('hora_fin').notNullable();
  });
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("elecciones");
};
