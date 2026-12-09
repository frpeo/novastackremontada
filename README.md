# EcoRuta Temuco

EcoRuta Temuco es una plataforma web turística diseñada para descubrir rutas,
emprendimientos, servicios y eventos sustentables de la región de La Araucanía.
El proyecto combina una portada HTML, una aplicación React y datos locales/API
para reunir en un solo sitio la información turística.

## Enlaces principales

- Sitio publicado: https://frpeo.github.io/novastackremontada/
- Aplicación React: https://frpeo.github.io/novastackremontada/aplicacion/
- Repositorio: https://github.com/frpeo/novastackremontada
- Seguimiento de errores: https://github.com/frpeo/novastackremontada/issues
- Pull requests: https://github.com/frpeo/novastackremontada/pulls

## Equipo

| Integrante | Roles asignados | Participación |
|---|---|---|
| Francisco Larenas | Developer, QA/Tester, Product Owner y Scrum Master | Desarrollo completo, pruebas, priorización del producto, revisión del trabajo y coordinación del Sprint |

Los roles pueden rotarse dentro del equipo durante los Sprints. En el estado
actual del repositorio, Francisco Larenas figura como la única persona que realizó
las contribuciones registradas.

## Estado

- Sprint: Sprint 3 - Semana 13
- Rama principal: `main`
- Publicación: GitHub Pages mediante GitHub Actions
- Última actualización de esta documentación: 8 de diciembre de 2026

## Tecnologías

- HTML5, CSS3 y JavaScript
- React 19 y React Router
- Vite
- Leaflet y OpenStreetMap
- JSON Server
- Node.js
- Open-Meteo
- iNaturalist
- Nominatim
- GitHub Actions y GitHub Pages

## Estructura del proyecto

```text
proyecto-frontend-novastack/
├── .github/
│   ├── ISSUE_TEMPLATE/hallazgo-qa.md
│   └── workflows/deploy-pages.yml
├── app/
│   ├── src/
│   ├── servidor/
│   ├── db.json
│   └── package.json
├── aplicacion/       # Construcción generada por Vite
├── css/
├── img/
├── js/
├── pages/
├── index.html
├── render.yaml
└── README.md
```

- `index.html`: portada HTML principal.
- `pages/`: páginas secundarias del sitio.
- `css/`: estilos del sitio HTML.
- `js/`: comportamiento JavaScript del sitio HTML.
- `app/`: aplicación React y servicios locales.
- `app/src/`: componentes, páginas y configuración de acceso a datos.
- `app/servidor/`: intermediario de Nominatim.
- `app/db.json`: datos iniciales de rutas, emprendimientos, reseñas y sugerencias.
- `aplicacion/`: salida de producción de Vite. No editar manualmente.
- `render.yaml`: configuración del servicio de Nominatim desplegado.

## Ejecutar el sitio HTML

Desde la raíz del proyecto, inicia cualquier servidor HTTP. Por ejemplo:

```bash
python -m http.server 5500
```

Luego abre `http://localhost:5500`.

## Ejecutar la aplicación React

Requisitos:

- Node.js 24 o una versión compatible
- npm

Instala las dependencias desde `app/`:

```bash
cd app
npm ci
```

Para trabajar con datos locales compartidos, inicia la API JSON:

```bash
npm run api
```

Para habilitar la búsqueda geográfica:

```bash
npm run nominatim
```

Finalmente, inicia la aplicación React:

```bash
npm run dev
```

Servicios locales:

| Servicio | Dirección |
|---|---|
| Aplicación React | http://localhost:5173 |
| API propia | http://localhost:3001 |
| Intermediario Nominatim | http://localhost:3002 |

Comprueba la API propia en:

- http://localhost:3001/rutas
- http://localhost:3001/emprendimientos
- http://localhost:3001/resenas
- http://localhost:3001/sugerencias
- http://localhost:3002/salud

### Secciones disponibles en React

Las rutas internas se abren con `/#/` porque la aplicación utiliza `HashRouter`:

- Inicio, mapa, rutas, detalle de ruta y propuesta de ruta.
- Lugares de interés, con distancia desde la ubicación del visitante y clima actual.
- Clima, con condiciones actuales y pronóstico de tres días para nueve ciudades.
- Agenda de eventos, destinos y actividades, guías de viaje y servicios turísticos.
- Gastronomía local y emprendimientos.

## Datos y persistencia

En desarrollo o cuando se configura `VITE_API_URL`, React puede consumir una API
compatible con el contrato descrito abajo.

En la publicación de GitHub Pages no existe una API compartida por defecto. En ese
entorno:

- Las rutas y los emprendimientos se leen desde `app/db.json`.
- Las reseñas y sugerencias se guardan en `localStorage` del navegador.
- Los cambios no se comparten entre visitantes ni dispositivos.

Para activar una API compartida en producción, define `VITE_API_URL` con la URL
de una API compatible antes de construir.

## API propia

### Evidencia visual del contrato

- [Tabla del contrato y lista de chequeo](https://imgur.com/a/yes-U7oRxZ6)
- [Lista de firmas del contrato](https://imgur.com/a/Tf8dfnA)

### Recursos

| Recurso | Operaciones | Uso principal |
|---|---|---|
| `rutas` | Leer | Inicio, listado y detalle de rutas |
| `emprendimientos` | Leer | Listado de emprendimientos locales |
| `resenas` | Leer, crear y borrar | Opiniones asociadas a una ruta |
| `sugerencias` | Leer y crear | Mejoras y propuestas de nuevas rutas |

### Modelo de datos

```ts
interface Ruta {
  id: number;
  nombre: string;
  latitud?: number;
  longitud?: number;
  imagen: string;
  alt: string;
  distanciaKm: number | null;
  dificultad: string;
  accesible: boolean | null;
  descripcion: string;
}

interface Emprendimiento {
  id: number;
  nombre: string;
  rubro: string;
  comuna: string;
  imagen: string;
  alt: string;
}

interface Resena {
  id: number;
  rutaId: number;
  autor: string;
  nota: number;
  comentario: string;
}

interface Sugerencia {
  id: number;
  rutaId: number | null;
  autor: string;
  tipo: "mejora" | "nueva_ruta";
  descripcion: string;
}
```

Para una sugerencia de mejora, `rutaId` identifica una ruta existente. Para una
nueva ruta, `rutaId` es `null`. El servidor genera los `id`; el frontend no los
envía en los POST.

### Contrato HTTP

| Método | Endpoint | Respuesta |
|---|---|---|
| `GET` | `/rutas` | Array de rutas |
| `GET` | `/rutas/:id` | Una ruta o 404 |
| `GET` | `/emprendimientos` | Array de emprendimientos |
| `GET` | `/resenas?rutaId=:id` | Reseñas de la ruta |
| `POST` | `/resenas` | Crea una reseña |
| `DELETE` | `/resenas/:id` | Borra una reseña |
| `GET` | `/sugerencias` | Array de sugerencias |
| `GET` | `/sugerencias?rutaId=:id` | Mejoras de una ruta |
| `GET` | `/sugerencias?tipo=nueva_ruta` | Propuestas de rutas nuevas |
| `POST` | `/sugerencias` | Crea una sugerencia |

Ejemplo de creación de reseña:

```json
{
  "rutaId": 1,
  "autor": "Ana",
  "nota": 5,
  "comentario": "Muy bien señalizado."
}
```

## APIs públicas

### Open-Meteo

Open-Meteo entrega el clima actual y el pronóstico de tres días en Inicio y en la
sección Clima de React. También muestra condiciones actuales en las fichas de
rutas y lugares, además de alimentar la página estática `pages/clima.html`.

- URL base: `https://api.open-meteo.com/v1`
- Endpoint: `/forecast`
- Autenticación: no requiere
- Datos usados: temperatura, humedad, sensación térmica, viento, códigos
  meteorológicos, máximas y mínimas diarias, con zona horaria de Chile

Ejemplo de consulta:

```text
/forecast?latitude=-38.71708&longitude=-72.58328&current=temperature_2m,wind_speed_10m,weather_code&timezone=America/Santiago
```

### iNaturalist

iNaturalist entrega observaciones cercanas en el detalle de las rutas que tienen
coordenadas.

- URL base: `https://api.inaturalist.org/v1`
- Endpoint: `/observations`
- Autenticación: no requiere
- Resultado visible: hasta cinco observaciones cercanas

Ejemplo de consulta:

```text
/observations?lat=-38.71708&lng=-72.58328&radius=20&per_page=5&order=desc&order_by=observed_on&quality_grade=research
```

### OpenStreetMap y Nominatim

Leaflet presenta el mapa y OpenStreetMap proporciona las teselas. Nominatim permite
buscar lugares públicos y convertir nombres en coordenadas.

- Teselas: `https://tile.openstreetmap.org`
- Búsqueda: `https://nominatim.openstreetmap.org/search`
- Intermediario local: `POST /buscar-ubicacion`
- Intermediario desplegado: `https://ecoruta-nominatim.onrender.com/buscar-ubicacion`

La aplicación no envía búsquedas directamente desde el navegador a Nominatim.
Las consultas pasan por `app/servidor/nominatim.mjs`, que aplica límite de
consultas, caché y restricciones CORS.

No uses el buscador para domicilios particulares ni datos personales. Se debe respetar
la [política de uso de Nominatim](https://operations.osmfoundation.org/policies/nominatim/).
OpenStreetMap atribuye sus datos a sus colaboradores bajo ODbL.

## KartaView

El detalle de una ruta permite abrir KartaView centrado en las coordenadas de la ruta
para consultar imágenes a nivel de calle cuando estén disponibles.

- Sitio: https://kartaview.org/landing
- Uso: enlace externo desde `MapaRuta`
- Importante: Leaflet sigue usando OpenStreetMap como mapa base

## Construir para GitHub Pages

Desde `app/`:

```bash
npm run build
npm run preview
```

Vite genera `aplicacion/index.html` y `aplicacion/mapa.html` en la raíz del proyecto.
El workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml) copia además la
portada HTML, las páginas secundarias y los recursos antes de publicar el sitio.

Variables disponibles:

| Variable | Uso |
|---|---|
| `VITE_API_URL` | URL pública de una API compatible |
| `VITE_NOMINATIM_PROXY_URL` | URL del intermediario Nominatim en producción |

Estas variables también pueden existir como variables del repositorio de GitHub Actions.

## Pruebas y calidad

Desde `app/` puedes ejecutar:

```bash
npm run lint
npm run build
```

Para reportar un problema encontrado durante las pruebas, usa la plantilla
[Hallazgo de QA](.github/ISSUE_TEMPLATE/hallazgo-qa.md). No adjuntar datos personales,
claves, tokens ni credenciales.
