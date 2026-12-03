/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("elecciones").insert([
    {
      id: 1,
      idcomite: 1,
      descripcion: "Elección de representantes del Comité Central 2026",
      fecha: "2026-09-15",
      hora_inicio: "08:00:00",
      hora_fin: "16:00:00",
    },
    {
      id: 2,
      idcomite: 2,
      descripcion: "Elección de representantes del Comité de Seguridad 2026",
      fecha: "2026-10-20",
      hora_inicio: "08:30:00",
      hora_fin: "15:30:00",
    },
    {
      id: 3,
      idcomite: 3,
      descripcion: "Elección de representantes del Comité de Bienestar 2026",
      fecha: "2026-11-25",
      hora_inicio: "08:00:00",
      hora_fin: "17:00:00",
    },
  ]);
};
