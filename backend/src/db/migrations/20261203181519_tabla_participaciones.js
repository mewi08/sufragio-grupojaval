/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
    await knex.schema.createTable('participaciones', (t) => {
    t.increments('idparticipacion').primary();
    t
      .integer('idelecciones')
      .unsigned()
      .notNullable()
      .references('idelecciones')
      .inTable('elecciones')
      .onDelete('CASCADE');
    t
      .integer('idtrabajador')
      .unsigned()
      .notNullable()
      .references('idtrabajador')
      .inTable('trabajadores')
      .onDelete('RESTRICT');
    t.date('fecha').notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  
};
