exports.seed = async function (knex) {
  await knex("sufragios").insert([
    // Elección 1: 22 votos
    ...[
      ...Array(9).fill(1),
      ...Array(5).fill(2),
      ...Array(4).fill(3),
      ...Array(3).fill(4),
      ...Array(1).fill(5),
    ].map((idcandidato, i) => ({
      id: i + 1,
      idcandidato,
    })),

    // Elección 2: 17 votos
    ...[
      ...Array(7).fill(6),
      ...Array(4).fill(7),
      ...Array(3).fill(8),
      ...Array(2).fill(9),
      ...Array(1).fill(10),
    ].map((idcandidato, i) => ({
      id: i + 23,
      idcandidato,
    })),

    // Elección 3: 24 votos
    ...[
      ...Array(12).fill(11),
      ...Array(6).fill(12),
      ...Array(3).fill(13),
      ...Array(2).fill(14),
      ...Array(1).fill(15),
    ].map((idcandidato, i) => ({
      id: i + 40,
      idcandidato,
    })),
  ]);
};
