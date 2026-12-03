/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("candidatos").insert([
    // Elección 1
    {
      id: 1,
      idtrabajador: 1,
      idelecciones: 1,
      slogan: "Unidos por un mejor futuro",
    },
    {
      id: 2,
      idtrabajador: 2,
      idelecciones: 1,
      slogan: "Tu voz construye el cambio",
    },
    {
      id: 3,
      idtrabajador: 3,
      idelecciones: 1,
      slogan: "Compromiso, respeto y liderazgo",
    },
    {
      id: 4,
      idtrabajador: 4,
      idelecciones: 1,
      slogan: "Juntos hacemos la diferencia",
    },
    { id: 5, idtrabajador: 5, idelecciones: 1, slogan: "Un comité para todos" },

    // Elección 2
    {
      id: 6,
      idtrabajador: 11,
      idelecciones: 2,
      slogan: "Seguridad para crecer juntos",
    },
    {
      id: 7,
      idtrabajador: 12,
      idelecciones: 2,
      slogan: "Prevenir es nuestra prioridad",
    },
    {
      id: 8,
      idtrabajador: 13,
      idelecciones: 2,
      slogan: "Trabajando seguros, llegamos más lejos",
    },
    {
      id: 9,
      idtrabajador: 14,
      idelecciones: 2,
      slogan: "Tu bienestar es nuestra responsabilidad",
    },
    {
      id: 10,
      idtrabajador: 15,
      idelecciones: 2,
      slogan: "Un ambiente seguro para todos",
    },

    // Elección 3
    {
      id: 11,
      idtrabajador: 21,
      idelecciones: 3,
      slogan: "Bienestar que nos une",
    },
    {
      id: 12,
      idtrabajador: 22,
      idelecciones: 3,
      slogan: "Porque todos merecemos estar mejor",
    },
    {
      id: 13,
      idtrabajador: 23,
      idelecciones: 3,
      slogan: "Más bienestar, mejores oportunidades",
    },
    {
      id: 14,
      idtrabajador: 24,
      idelecciones: 3,
      slogan: "Tu bienestar también es nuestra meta",
    },
    {
      id: 15,
      idtrabajador: 25,
      idelecciones: 3,
      slogan: "Creciendo juntos como equipo",
    },
  ]);
};
