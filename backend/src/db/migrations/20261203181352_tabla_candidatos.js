/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('candidatos', (t) => {
    t.increments('idcandidato').primary();
    t
      .integer('idtrabajador')
      .unsigned()
      .notNullable()
      .references('idtrabajador')
      .inTable('trabajadores')
      .onDelete('CASCADE');
    t
      .integer('idelecciones')
      .unsigned()
      .notNullable()
      .references('idelecciones')
      .inTable('elecciones')
      .onDelete('RESTRICT');
    t.string('slogan', 200);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("candidatos");
};
