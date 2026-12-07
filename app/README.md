# React + Vite

## Desarrollo local

Desde `app/`, instala las dependencias:

```bash
npm ci
```

Usa tres terminales dentro de `app/`:

```bash
# Terminal 1: API propia
npm run api
```

```bash
# Terminal 2: intermediario Nominatim
npm run nominatim
```

```bash
# Terminal 3: interfaz React
npm run dev
```

La API propia queda en `http://localhost:3001`, el intermediario en
`http://localhost:3002` y Vite normalmente en `http://localhost:5173`.
Puedes comprobar los recursos de la API propia en:

- `http://localhost:3001/rutas`
- `http://localhost:3001/emprendimientos`
- `http://localhost:3001/resenas`
- `http://localhost:3001/sugerencias`
- `http://localhost:3002/salud`

`npm run nominatim` permite el origen local `http://localhost:5173`. No envíes
domicilios particulares ni datos personales al buscador de ubicaciones.
En desarrollo, Vite usa por defecto `http://localhost:3002/buscar-ubicacion`.

## Publicación

El sitio se publica en GitHub Pages mediante el workflow de GitHub Actions al actualizar `main`.
La versión publicada usa los datos iniciales de `db.json`; las reseñas y sugerencias se
guardan en el almacenamiento local del navegador y no se comparten entre visitantes. Para
mantener una API compartida, configura `VITE_API_URL` con la URL pública de una API compatible.
La portada de React reúne eventos, clima por ciudad, mapa, destinos, servicios y rutas destacadas,
y conserva el acceso a rutas, emprendimientos y propuestas desde el menú de Aplicación. Los enlaces
de clima, eventos, lugares, explorar y guías conducen a sus páginas del sitio principal.
Inicio de React y las fichas de ruta consultan el clima de Open-Meteo; en el sitio HTML,
`pages/lugares.html` consulta el clima de los lugares con coordenadas.
El detalle de las rutas con coordenadas también consulta iNaturalist para mostrar hasta cinco
observaciones de biodiversidad cercanas. Esta consulta es independiente del clima y no requiere
autenticación.
El detalle también muestra un mapa interactivo con Leaflet y OpenStreetMap; desde allí se puede
abrir KartaView (antes OpenStreetView) para explorar imágenes a nivel de calle de la zona.
Inicio y la página `Proponer ruta` usan el mapa Leaflet/OpenStreetMap con búsqueda por Nominatim.
La búsqueda usa el intermediario desplegado en
`https://ecoruta-nominatim.onrender.com/buscar-ubicacion`, configurado para permitir el origen
`https://frpeo.github.io`. La variable `VITE_NOMINATIM_PROXY_URL` está configurada en GitHub
Actions; `render.yaml` conserva la definición del servicio Node.js. El servicio gratuito puede
suspenderse por inactividad y tardar en responder al primer acceso posterior.

`npm run build` genera `aplicacion/index.html` y `aplicacion/mapa.html` en la raíz del proyecto.
El workflow de Pages construye esos archivos y los publica junto con la portada HTML.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
