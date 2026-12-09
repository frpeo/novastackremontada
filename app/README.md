# EcoRuta React

Aplicación React/Vite de EcoRuta Temuco. Esta carpeta contiene la interfaz React,
la API JSON local y el intermediario de búsqueda geográfica.

La documentación completa del proyecto está en el
[README principal](../README.md).

## Desarrollo local

Instala las dependencias:

```bash
npm ci
```

Usa tres terminales dentro de `app/`.

### Terminal 1: API propia

```bash
npm run api
```

### Terminal 2: búsqueda con Nominatim

```bash
npm run nominatim
```

### Terminal 3: aplicación React

```bash
npm run dev
```

Servicios:

- React: http://localhost:5173
- API JSON: http://localhost:3001
- Proxy Nominatim: http://localhost:3002

## Scripts

| Comando | Acción |
|---|---|
| `npm run dev` | Inicia Vite en desarrollo |
| `npm run api` | Inicia JSON Server con `db.json` |
| `npm run nominatim` | Inicia el proxy de Nominatim |
| `npm run build` | Genera la aplicación en `../aplicacion` |
| `npm run preview` | Sirve localmente la construcción |
| `npm run lint` | Ejecuta Oxlint |

## Publicación

`npm run build` genera los archivos de producción en `../aplicacion`.
GitHub Actions construye y publica el proyecto en GitHub Pages desde `main`.

En producción sin `VITE_API_URL`:

- Las rutas y emprendimientos provienen de `db.json`.
- Las reseñas y sugerencias se guardan en `localStorage`.
- Los datos locales no se comparten entre navegadores o visitantes.

## APIs externas

- Open-Meteo: clima actual y pronóstico.
- iNaturalist: biodiversidad observada cerca de las rutas.
- Nominatim: búsqueda geográfica mediante proxy.
- OpenStreetMap: teselas del mapa mediante Leaflet.
- KartaView: enlace externo para imágenes a nivel de calle.

No envíes domicilios particulares ni datos personales al buscador de ubicaciones.
