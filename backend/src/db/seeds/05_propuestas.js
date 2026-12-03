/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("propuestas").insert([
    // Candidato 1
    {
      id: 1,
      idcandidato: 1,
      descripcion:
        "Mejorar la comunicación entre trabajadores y representantes.",
    },
    {
      id: 2,
      idcandidato: 1,
      descripcion: "Organizar reuniones mensuales para escuchar sugerencias.",
    },
    {
      id: 3,
      idcandidato: 1,
      descripcion: "Promover actividades de integración laboral.",
    },

    // Candidato 2
    {
      id: 4,
      idcandidato: 2,
      descripcion: "Implementar un buzón de sugerencias.",
    },
    {
      id: 5,
      idcandidato: 2,
      descripcion: "Promover la transparencia en las decisiones.",
    },
    {
      id: 6,
      idcandidato: 2,
      descripcion: "Crear espacios de participación para todos.",
    },

    // Candidato 3
    {
      id: 7,
      idcandidato: 3,
      descripcion: "Fortalecer la coordinación entre áreas.",
    },
    {
      id: 8,
      idcandidato: 3,
      descripcion: "Promover el respeto y la igualdad laboral.",
    },
    {
      id: 9,
      idcandidato: 3,
      descripcion: "Realizar evaluaciones periódicas de las necesidades.",
    },

    // Candidato 4
    {
      id: 10,
      idcandidato: 4,
      descripcion: "Impulsar campañas de integración.",
    },
    {
      id: 11,
      idcandidato: 4,
      descripcion: "Mejorar los canales de comunicación.",
    },
    {
      id: 12,
      idcandidato: 4,
      descripcion: "Organizar actividades de reconocimiento.",
    },

    // Candidato 5
    {
      id: 13,
      idcandidato: 5,
      descripcion: "Escuchar las necesidades de los trabajadores.",
    },
    {
      id: 14,
      idcandidato: 5,
      descripcion: "Informar periódicamente sobre los acuerdos.",
    },
    {
      id: 15,
      idcandidato: 5,
      descripcion: "Promover iniciativas de mejora continua.",
    },

    // Candidato 6
    {
      id: 16,
      idcandidato: 6,
      descripcion: "Realizar inspecciones periódicas de seguridad.",
    },
    {
      id: 17,
      idcandidato: 6,
      descripcion: "Promover capacitaciones sobre prevención de riesgos.",
    },
    {
      id: 18,
      idcandidato: 6,
      descripcion: "Mejorar la señalización de las áreas de trabajo.",
    },

    // Candidato 7
    {
      id: 19,
      idcandidato: 7,
      descripcion: "Organizar simulacros de emergencia.",
    },
    {
      id: 20,
      idcandidato: 7,
      descripcion: "Difundir protocolos de seguridad.",
    },
    {
      id: 21,
      idcandidato: 7,
      descripcion: "Promover el uso adecuado de equipos de protección.",
    },

    // Candidato 8
    {
      id: 22,
      idcandidato: 8,
      descripcion: "Identificar y reportar condiciones inseguras.",
    },
    {
      id: 23,
      idcandidato: 8,
      descripcion: "Implementar jornadas de capacitación.",
    },
    {
      id: 24,
      idcandidato: 8,
      descripcion: "Fomentar una cultura de prevención.",
    },

    // Candidato 9
    {
      id: 25,
      idcandidato: 9,
      descripcion: "Realizar campañas de salud ocupacional.",
    },
    {
      id: 26,
      idcandidato: 9,
      descripcion: "Mejorar las condiciones de los espacios laborales.",
    },
    {
      id: 27,
      idcandidato: 9,
      descripcion: "Promover pausas activas durante la jornada.",
    },

    // Candidato 10
    {
      id: 28,
      idcandidato: 10,
      descripcion: "Revisar periódicamente los equipos de protección.",
    },
    {
      id: 29,
      idcandidato: 10,
      descripcion: "Fortalecer los protocolos de emergencia.",
    },
    {
      id: 30,
      idcandidato: 10,
      descripcion: "Promover la participación en actividades preventivas.",
    },

    // Candidato 11
    {
      id: 31,
      idcandidato: 11,
      descripcion: "Organizar actividades deportivas y recreativas.",
    },
    {
      id: 32,
      idcandidato: 11,
      descripcion: "Promover campañas de salud integral.",
    },
    {
      id: 33,
      idcandidato: 11,
      descripcion: "Crear espacios de integración entre compañeros.",
    },

    // Candidato 12
    {
      id: 34,
      idcandidato: 12,
      descripcion: "Impulsar programas de bienestar laboral.",
    },
    {
      id: 35,
      idcandidato: 12,
      descripcion: "Organizar campañas de alimentación saludable.",
    },
    {
      id: 36,
      idcandidato: 12,
      descripcion: "Promover actividades de reconocimiento.",
    },

    // Candidato 13
    {
      id: 37,
      idcandidato: 13,
      descripcion: "Realizar encuestas sobre satisfacción laboral.",
    },
    {
      id: 38,
      idcandidato: 13,
      descripcion: "Promover talleres de desarrollo personal.",
    },
    {
      id: 39,
      idcandidato: 13,
      descripcion: "Organizar actividades de convivencia.",
    },

    // Candidato 14
    {
      id: 40,
      idcandidato: 14,
      descripcion: "Implementar jornadas de integración.",
    },
    {
      id: 41,
      idcandidato: 14,
      descripcion: "Promover campañas de prevención de enfermedades.",
    },
    {
      id: 42,
      idcandidato: 14,
      descripcion: "Fomentar actividades recreativas.",
    },

    // Candidato 15
    {
      id: 43,
      idcandidato: 15,
      descripcion: "Desarrollar actividades de trabajo en equipo.",
    },
    {
      id: 44,
      idcandidato: 15,
      descripcion: "Promover iniciativas de apoyo entre trabajadores.",
    },
    {
      id: 45,
      idcandidato: 15,
      descripcion: "Organizar eventos de reconocimiento.",
    },
  ]);
};
