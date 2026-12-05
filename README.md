# TiendaSimple - TP2

Continuación del TP1. El proyecto incorpora una API de productos en Node.js y
Express, consumida por el frontend React/Vite.

## Enlaces

- Aplicación publicada: https://tp2-quijon.netlify.app/
- API de productos: https://tiendasimple-api-n6ky.onrender.com/api/products
- Repositorio: https://github.com/marlenadriana12-arch/TP2-Quijon
- Tablero Kanban público: https://github.com/users/marlenadriana12-arch/projects/1
- Pull request fusionado: https://github.com/marlenadriana12-arch/TP2-Quijon/pull/1
- GitHub Actions: https://github.com/marlenadriana12-arch/TP2-Quijon/actions

El endpoint público devuelve los cinco productos del catálogo. El servicio
gratuito de Render puede tardar unos segundos en responder si estaba inactivo.

## Tecnologías y estructura

- Frontend: React, Vite y React Router, en `tienda-simple/`.
- Backend: Node.js y Express, en `backend/`.
- API: `GET /api/products`.
- Contenedor: `backend/Dockerfile`.
- Integración continua: `.github/workflows/backend-docker.yml`.
- Despliegue: frontend en Netlify y backend en Render.

## Ejecución local en Windows

Requiere Node.js 22 o superior. Abrí dos terminales de PowerShell desde la
carpeta del proyecto y usá `npm.cmd` para evitar el bloqueo de `npm.ps1`.

Terminal 1, iniciar el backend:

```powershell
cd backend
npm.cmd install
npm.cmd start
```

Terminal 2, iniciar el frontend:

```powershell
cd tienda-simple
npm.cmd install
npm.cmd run dev
```

Dejá ambas terminales abiertas y abrí la dirección que muestra Vite,
normalmente `http://localhost:5173/`. La API local está en
`http://localhost:3000/api/products`; Vite redirige `/api` al backend local.
El detalle de producto conserva los datos locales del TP1.

## Docker

Desde la carpeta raíz del proyecto:

```powershell
docker build -t tiendasimple-backend ./backend
docker run --rm -p 3000:3000 tiendasimple-backend
```

## Integración continua y despliegue

GitHub Actions construye la imagen Docker del backend en cada push a `main`;
el workflow no publica la imagen en un registry. El backend se despliega en
Render y el frontend en Netlify. Netlify usa `tienda-simple` como directorio
base y la variable `VITE_API_URL` apunta al endpoint público de Render.

## Tareas del tablero Kanban

Estas tres tareas resumen el trabajo realizado y el cierre de la entrega.
Ubicalas en el tablero como completadas en **Listo**.

| Tarea | Estado |
| --- | --- |
| Implementar el backend, el Dockerfile y GitHub Actions | Listo |
| Integrar, publicar y comprobar el frontend y la API | Listo |
| Completar el repositorio, el tablero Kanban y el ZIP final | Listo |

## Entrega

El archivo `TP2_Quijon.zip` debe incluir el código y la documentación, pero no
carpetas generadas como `node_modules/` ni `dist/`. Antes de enviar, comprobá
que el tablero público contenga las tareas de la tabla y que este README esté
actualizado en la rama `main`.
