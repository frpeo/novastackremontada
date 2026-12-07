# React + Vite

## Cómo levantar la API en local

En una terminal situada dentro de `app`, ejecuta:

```bash
npm install
npm run api
```

La API se levanta en `http://localhost:3001`. Puedes comprobar los recursos en:

- `http://localhost:3001/rutas`
- `http://localhost:3001/emprendimientos`
- `http://localhost:3001/resenas`

En otra terminal dentro de `app`, ejecuta `npm run dev` para iniciar la aplicación React.

## Publicación

La aplicación se genera en `../aplicacion` con `npm run build` y se publica dentro del sitio
estático mediante GitHub Actions al actualizar `main`. La URL es
https://frpeo.github.io/novastackremontada/aplicacion/.
GitHub Pages no ejecuta `json-server`: la versión publicada usa los datos iniciales de `db.json`
y guarda las reseñas nuevas o eliminadas en el almacenamiento local de cada navegador, sin
compartirlas entre visitantes. Para compartir reseñas hace falta desplegar una API con persistencia.
Las fichas de Cerro Ñielol, Museo Regional y Pabellón Araucanía consultan el clima actual de
Open-Meteo; necesitan conexión a internet y muestran su detalle al activar el botón accesible.

## API pública externa

| Dato | Valor |
|---|---|
| Nombre | iNaturalist |
| URL base | https://api.inaturalist.org/v1 |
| Endpoint | `/observations?lat=-38.725&lng=-72.588&radius=2&quality_grade=research&photos=true&per_page=6&locale=es` |
| Autenticación | No requiere |
| Vista | Inicio, sección «Naturaleza cerca de Temuco» |
| Utilidad | Consultar especies observadas cerca de Temuco y sus fotografías para explorar la biodiversidad local |

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
