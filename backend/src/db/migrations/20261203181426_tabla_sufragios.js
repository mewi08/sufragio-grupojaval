/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
   await knex.schema.createTable('sufragios', (t) => {
    t.increments('idsufragio').primary();
    t
      .integer('idcandidato')
      .unsigned()
      .notNullable()
      .references('idcandidato')
      .inTable('candidatos')
      .onDelete('RESTRICT');
  });

};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  
};
