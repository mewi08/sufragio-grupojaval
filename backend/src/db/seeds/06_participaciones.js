exports.seed = async function (knex) {
  await knex("participaciones").insert([
    // Elección 1: 22 participantes
    ...[
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
      22,
    ].map((id, i) => ({
      id: i + 1,
      idelecciones: 1,
      idtrabajador: id,
      fecha: "2026-09-15",
    })),

    // Elección 2: 18 participantes
    ...[1, 2, 3, 5, 6, 8, 9, 11, 12, 13, 15, 17, 18, 20, 22, 24, 26, 28].map(
      (id, i) => ({
        id: i + 23,
        idelecciones: 2,
        idtrabajador: id,
        fecha: "2026-10-20",
      }),
    ),

    // Elección 3: 25 participantes
    ...[
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
      22, 23, 24, 25,
    ].map((id, i) => ({
      id: i + 41,
      idelecciones: 3,
      idtrabajador: id,
      fecha: "2026-11-25",
    })),
  ]);
};
