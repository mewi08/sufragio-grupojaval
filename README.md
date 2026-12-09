# Sufragio – Grupo JAVAL

Sistema de votación para elegir representantes de comités de la empresa. Los trabajadores votan con su DNI durante una elección activa, y el panel muestra los resultados.

## Módulos

- **Inicio (panel):** elige una elección y muestra el gráfico de votos por candidato.
- **Trabajadores:** crear, editar y eliminar trabajadores.
- **Equipos:** elige una elección y revisa sus candidatos y propuestas.
- **Sufragio:** el votante escribe su DNI, ve los candidatos de la votación activa y confirma su voto.

## Reglas de votación

- Solo se puede votar durante la fecha y el horario de una elección.
- Cada trabajador vota una sola vez por elección.
- Las elecciones, comités y candidatos se cargan directamente en la base de datos (SQL o semillas).

## Tecnologías

- **Backend:** Node.js, Express, Knex, MySQL
- **Frontend:** React, Vite, React Router, Recharts, Lucide React

## Estructura

```
sufragio-grupojaval/
├── backend/     # API REST y conexión a MySQL
└── frontend/    # Interfaz en React
```

## Cómo empezar

1. Levanta el backend (ver `backend/README.md`).
2. Levanta el frontend (ver `frontend/README.md`).
3. Abre `http://localhost:5173` en el navegador.

## Documentación por parte

- [Backend](backend/README.md)
- [Frontend](frontend/README.md)