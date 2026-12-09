# Frontend – Sufragio

Interfaz en React para votar, ver candidatos, revisar resultados y administrar trabajadores.

## Requisitos

- Node.js 20.19 o superior (Vite 8 lo requiere)
- El backend corriendo en `http://localhost:3000`

## Instalación

```bash
cd frontend
npm install
```

Las dependencias ya incluyen `recharts` para el gráfico de resultados y `lucide-react` para los íconos.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con Vite |
| `npm run build` | Genera la versión lista para producción en `dist/` |
| `npm run preview` | Sirve la versión generada en `dist/` para probarla |
| `npm run lint` | Revisa el código con ESLint |

La aplicación abre en `http://localhost:5173`.

## Pantallas

| Ruta | Pantalla | Qué hace |
|---|---|---|
| `/` | Inicio | Elige una elección y muestra el gráfico de votos |
| `/trabajadores` | Trabajadores | Tabla con crear, editar y eliminar, con paginación |
| `/equipos` | Equipos | Elige una elección y revisa los candidatos y sus propuestas |
| `/sufragio` | Sufragio | El votante busca su DNI y vota por un candidato |

## Componentes reutilizables

En `src/components/ui`:

- `Page`: título, subtítulo y migas de pan.
- `Card`: contenedor con título, subtítulo y badge.
- `ItemCard`: tarjeta con título, descripción, detalles y acciones.
- `CardCarousel`: muestra un elemento a la vez con flechas.
- `DataTable`: tabla con estados de carga y error.
- `ConfirmDialog` y `Dialog`: ventanas de confirmación y formularios.
- `Alert`: mensajes de éxito o error.

En `src/components/crud`:

- `CrudPage` e `ItemCard` (versión con props `titulo` y `descripcion`).

En `src/modules/elecciones`:

- `ElectionSelect`: selector de elecciones.

## Hooks

- `useElections`: lista de elecciones, candidatos y resultados de la elección elegida (pantallas Inicio y Equipos).
- `useSufragio`: votación activa, candidatos de esa votación y función de votar (pantalla Sufragio).
- `useWorkers`: lista, búsqueda por DNI, crear, editar y eliminar trabajadores.

## Servicios

Las llamadas a la API están en `elecciones.service.js` y en el servicio de trabajadores. Todas usan una función `request` que lanza un error con `err.status` cuando la respuesta no es correcta.

Antes de usarlas, revisa que la constante `BASE` apunte a la ruta de tu backend. Si Vite no conecta con el backend por el puerto, puedes configurar un proxy en `vite.config.js`.


## Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── crud/        # CrudPage e ItemCard de administración
│   │   ├── layout/      # AppLayout y menú lateral
│   │   └── ui/          # componentes reutilizables
│   └── modules/
│       ├── panel/       # pantalla de inicio
│       ├── elecciones/  # equipos, sufragio y hooks de elecciones
│       └── trabajadores/
├── vite.config.js
└── package.json
```