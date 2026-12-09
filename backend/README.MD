# Backend – Sufragio

API REST para manejar comités, elecciones, candidatos, propuestas, votos y trabajadores.

## Requisitos

- Node.js 18.11 o superior
- MySQL 8

## Instalación

```bash
cd backend
npm install
```

Crea un archivo `.env` en la carpeta `backend` con los datos de tu base de datos:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=sufragio
PORT=3000
```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor y lo reinicia al cambiar archivos |
| `npm start` | Inicia el servidor sin reiniciarlo automáticamente |
| `npm run migrate` | Crea las tablas en la base de datos |
| `npm run migrate:rollback` | Borra todas las tablas |
| `npm run seed` | Carga los datos de prueba |
| `npm run db:reset` | Borra, vuelve a crear las tablas y carga los datos de prueba |

`npm run db:reset` borra todos los datos. Úsalo solo en desarrollo.

Para empezar por primera vez:

```bash
npm run migrate
npm run seed
npm run dev
```

La API queda en `http://localhost:3000`.

## Tablas

| Tabla | Descripción |
|---|---|
| `comites` | Comités de la empresa |
| `elecciones` | Elecciones de cada comité, con fecha y horario |
| `trabajadores` | Datos de los trabajadores, incluido el DNI |
| `candidatos` | Trabajadores que se postulan, con su slogan |
| `propuestas` | Propuestas de cada candidato |
| `sufragios` | Votos recibidos por cada candidato |
| `participaciones` | Registro de quién votó en cada elección |

La tabla `participaciones` tiene una restricción única por elección y trabajador, así que la base de datos también impide votar dos veces.

## Endpoints

Todas las rutas usan el prefijo `/api/elecciones`. Ajusta los nombres si tu router usa otros.

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/todas` | Lista todas las elecciones |
| GET | `/activa` | Devuelve la elección activa ahora (404 si no hay) |
| GET | `/:id/candidatos` | Candidatos y propuestas de una elección |
| GET | `/:id/resultados` | Votos por candidato, de mayor a menor |
| GET | `/trabajador/:dni` | Busca un trabajador por DNI |
| POST | `/votar` | Registra un voto|

Si el servidor limita las peticiones y recibes un error 429, es el límite de `express-rate-limit`. Espera un momento y vuelve a intentar.

## Formato de respuesta

Respuesta correcta:

```json
{ "success": true, "data": [ ... ] }
```

Error:

```json
{ "success": false, "message": "No hay candidatos" }
```

## Reglas del voto

Al registrar un voto, el backend revisa:

1. Que el DNI y el candidato existan (404 si no).
2. Que la fecha y la hora actuales estén dentro de la elección (409 si no).
3. Que el trabajador no haya votado antes en esa elección (409 si ya votó).

El voto se guarda dentro de una transacción, así que si algo falla no queda un registro a medias.

## Dependencias principales

| Paquete | Para qué sirve |
|---|---|
| `express` | Servidor y rutas |
| `knex` | Consultas y migraciones |
| `mysql2` | Conexión con MySQL |
| `dotenv` | Lee el archivo `.env` |
| `express-rate-limit` | Limita las peticiones por IP |

## Estructura

```
backend/
├── src/
│   ├── server.js                  # punto de entrada
│   ├── modules/
│   │   └── elecciones/            # servicio, rutas y controladores de elecciones
│   └── shared/
│       ├── config/db.js           # conexión a MySQL con Knex
│       └── utils/response.js      # httpError
├── migrations/                    # tablas de la base de datos
└── seeds/                         # datos de prueba
```