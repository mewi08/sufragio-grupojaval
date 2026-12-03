/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('candidatos', (t) => {
    t.increments('id').primary();
    t.integer('idtrabajador').unsigned().notNullable().references('id').inTable('trabajadores').onDelete('RESTRICT');
    t.integer('idelecciones').unsigned().notNullable().references('id').inTable('elecciones').onDelete('RESTRICT');
    t.string('slogan', 200).notNullable();
    t.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists("candidatos");
};
