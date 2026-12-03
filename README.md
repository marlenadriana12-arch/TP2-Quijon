# TiendaSimple - TP2

Continuación del TP1. El frontend React/Vite está en `tienda-simple/` y el
backend Node.js está en `backend/`.

## Enlaces de publicación

- Frontend: pendiente de publicar en Netlify.
- API de productos: pendiente de publicar en Render (`/api/products`).
- Repositorio GitHub: pendiente de crear y conectar.
- Tablero Kanban público: pendiente de crear.

## Ejecutar localmente

Requiere Node.js 22 o superior.

Terminal 1, iniciar el backend:

```powershell
cd backend
npm start
```

Terminal 2, iniciar el frontend:

```powershell
cd tienda-simple
npm install
npm run dev
```

Vite redirige `/api` al backend local en `http://localhost:3000`. El endpoint
único de productos es `http://localhost:3000/api/products`. El detalle del
producto conserva los datos locales del TP1.

Para verificar la imagen de Docker:

```powershell
docker build -t tiendasimple-backend ./backend
docker run --rm -p 3000:3000 tiendasimple-backend
```

## Despliegue

- Render: conectar el repositorio y usar el blueprint `render.yaml`. El servicio
  se construye desde `backend/Dockerfile` y publica `/api/products`.
- Netlify: conectar el repositorio, establecer `tienda-simple` como directorio
  base y configurar `VITE_API_URL` con la URL completa del backend, por ejemplo
  `https://<servicio>.onrender.com/api/products`. `netlify.toml` configura el
  build y el fallback para React Router.
- GitHub Actions: `.github/workflows/backend-docker.yml` construye la imagen
  Docker en cada push a `main`; no la publica en un registry.

Para cumplir el flujo de ramas, crear `feature/backend-api` en GitHub, subir
estos cambios a esa rama y abrir un Pull Request hacia `main`. El workflow se
ejecutará al hacer el merge y cada push posterior a `main`.

## Tablero Kanban

Enlace público: pendiente de crear. Estas tareas están listas para cargarse en
un proyecto Kanban:

| Tarea | Estado |
| --- | --- |
| Implementar endpoint JSON de productos | Finalizada |
| Conectar el catálogo con el backend | Finalizada |
| Crear Dockerfile y pipeline de GitHub Actions | Finalizada |
| Crear repositorio y fusionar `feature/backend-api` en `main` | Pendiente |
| Publicar frontend y backend y comprobar la integración | En progreso |
| Crear tablero Kanban público y cargar las tareas | Pendiente |

## Entrega

Comprimir el proyecto como `TP2_Quijon.zip`, excluyendo `node_modules/`, `dist/`
y demás carpetas generadas. Sustituir los enlaces pendientes anteriores por las
URLs reales antes de entregar.
