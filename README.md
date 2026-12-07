# Nombre del Proyecto / Novastack

## Integrantes y y roles de cada integrante (Sprint actual)

| Nombre | Rol ágil |
| Francisco Larenas | Developers | | QA/Tester | | Product Owner | | Scrum Master | | Developers |

## Descripción breve del trabajo

> "EcoRuta Temuco" necesita centralizar su información turística dispersa creando una plataforma web accesible. Esto permitirá a turistas y locales descubrir rutas y emprendimientos sustentables en La Araucanía de forma fácil y unificada.

## Estructura del proyecto

```text
proyecto-frontend-novastack/
│
├── index.html
├── README.md
├── app/                 # React, API local y proxy Nominatim
├── aplicacion/          # Salida generada por Vite para Pages
├── css/
├── img/
├── js/
└── pages/
```

### Descripción de los archivos y carpetas

- **`index.html`**: Página principal que presenta la información más importante de EcoRuta Temuco y los accesos a otras secciones.
- **`app/`**: Aplicación React/Vite, base JSON local y servidor intermediario de Nominatim.
- **`aplicacion/`**: Archivos compilados por `npm run build`; no se editan manualmente.
- **`pages/`**: Carpeta destinada a las páginas HTML secundarias del sitio.
- **`css/`**: Archivos CSS utilizados para los estilos y el diseño adaptable a distintos dispositivos.
- **`img/`**: Imágenes y otros recursos visuales del sitio web.
- **`js/`**: Archivos JavaScript para las funcionalidades interactivas.
- **`README.md`**: Documentación general del proyecto.

## Tecnologías utilizadas

- HTML5, CSS3 y JavaScript.
- React, Vite, React Router y Leaflet.
- Node.js y `json-server` para desarrollo local.
- Open-Meteo e iNaturalist; Nominatim mediante un intermediario propio.
- OpenStreetMap para cartografía y KartaView para imágenes a nivel de calle.

## Cómo ejecutar este proyecto

Sirve la carpeta raíz mediante un servidor HTTP para navegar el sitio HTML.
Para la interfaz React, abre una terminal en `app/`:

```bash
npm ci
npm run dev
```

Para activar la API propia y la búsqueda geográfica local, inicia también
`npm run api` y `npm run nominatim` en terminales separadas; los pasos completos
están en «Cómo levantar la API en local».

## Estado del proyecto:

- Sprint actual: Sprint 3 (Semana 13)
- Última actualización: (07-12-2026)

## Tablero Kanban:

Enlace al tablero: q

## Enlace de despliegue:

https://frpeo.github.io/novastackremontada/

## Aplicación React y API pública

La aplicación está disponible desde el sitio en
https://frpeo.github.io/novastackremontada/aplicacion
En el detalle de cada ruta se consultan observaciones de biodiversidad cercanas a sus coordenadas.

- **API:** iNaturalist API
- **URL base:** `https://api.inaturalist.org/v1`
- **Endpoint:** `GET /observations?lat={latitud}&lng={longitud}&radius=20&per_page=5&order=desc&order_by=observed_on&quality_grade=research`
- **Autenticación:** no requiere.
- **Vista:** detalle de una ruta con coordenadas.
- **Utilidad:** permite conocer especies observadas recientemente cerca del destino.

## API propia

Contrato técnico de Semana 11 a partir del modelo y las operaciones presentes en la aplicación.
La fecha, los nombres y roles de quienes participaron y las firmas deben ser confirmados por el
equipo.

### Evidencia visual

- [Tabla del contrato y lista de chequeo](https://imgur.com/a/yes-U7oRxZ6)
- [Lista de firmas](https://imgur.com/a/Tf8dfnA)

### Recursos

| Recurso | La interfaz lo… | Vistas que lo usan | Para qué le sirve al usuario |
|---|---|---|---|
| `rutas` | solo lee | `Inicio`, `Rutas`, `DetalleRuta` | Explorar destinos, ver sus características y consultar su detalle. |
| `emprendimientos` | solo lee | `Emprendimientos` | Encontrar emprendimientos locales, su rubro y comuna. |
| `resenas` | lee, crea y borra | `DetalleRuta`, `Resenas`, `FormularioResena` | Leer opiniones de una ruta, publicar una reseña y borrar una propia. |
| `sugerencias` | lee y crea | `Inicio`, `Rutas`, `DetalleRuta`, `ProponerRuta` | Proponer mejoras para una ruta existente o nuevas rutas para la comunidad. |

### Modelo de datos

El servidor genera los `id`; el frontend no los envía al crear una reseña. Las coordenadas de
`Ruta` son opcionales y `distanciaKm` y `accesible` admiten `null` mientras no haya información
confirmada.

**`rutas`**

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
```

```json
{
  "id": 1,
  "nombre": "Cerro Ñielol",
  "latitud": -38.71708,
  "longitud": -72.58328,
  "imagen": "img/cerro-nielol.png",
  "alt": "Cerro Ñielol en Temuco",
  "distanciaKm": 4,
  "dificultad": "baja",
  "accesible": true,
  "descripcion": "Monumento natural ubicado en la zona urbana, ideal para senderismo y vista panorámica."
}
```

**`emprendimientos`**

```ts
interface Emprendimiento {
  id: number;
  nombre: string;
  rubro: string;
  comuna: string;
  imagen: string;
  alt: string;
}
```

```json
{
  "id": 1,
  "nombre": "Raíces del Ñielol",
  "rubro": "Tejidos de lana y artesanías",
  "comuna": "Temuco",
  "imagen": "img/raices-del-nielol.png",
  "alt": "Emprendimiento Raíces del Ñielol"
}
```

**`resenas`**

```ts
interface Resena {
  id: number;
  rutaId: number; // relación con rutas
  autor: string;
  nota: number; // de 1 a 5
  comentario: string;
}
```

```json
{
  "id": 1,
  "rutaId": 1,
  "autor": "Ana",
  "nota": 5,
  "comentario": "Muy bien señalizado."
}
```

**`sugerencias`**

```ts
interface Sugerencia {
  id: number;
  rutaId: number | null;
  autor: string;
  tipo: "mejora" | "nueva_ruta";
  descripcion: string;
}
```

- Para `tipo: "mejora"`, `rutaId` identifica una ruta existente.
- Para `tipo: "nueva_ruta"`, `rutaId` es `null`. La descripción incluye el nombre,
  sector y descripción del recorrido; si se buscó una ubicación, también sus coordenadas.
- `autor` es obligatorio y `descripcion` admite hasta 500 caracteres.
- El frontend no envía `id` en el `POST`; lo genera el servidor.

### Contrato

| Método | Endpoint | Envía el frontend | Responde la API | Código | Vista o componente |
|---|---|---|---|---|---|
| `GET` | `/rutas` | nada | arreglo de rutas | 200 | `Inicio`, `Rutas` |
| `GET` | `/rutas/:id` | nada | una ruta o respuesta vacía si no existe | 200 · 404 | `DetalleRuta` |
| `GET` | `/emprendimientos` | nada | arreglo de emprendimientos | 200 | `Emprendimientos` |
| `GET` | `/resenas?rutaId=:id` | nada | reseñas de esa ruta | 200 | `Resenas` |
| `POST` | `/resenas` | `{ rutaId, autor, nota, comentario }` (sin `id`) | reseña creada con `id` generado por el servidor | 201 | `FormularioResena` |
| `DELETE` | `/resenas/:id` | nada | objeto vacío | 200 | `Resenas` |
| `GET` | `/sugerencias` | nada | arreglo completo; Inicio permite filtrar por tipo | 200 | `Inicio`, `Sugerencias` |
| `GET` | `/sugerencias?rutaId=:id` | nada | mejoras de esa ruta | 200 | `DetalleRuta`, `Sugerencias` |
| `GET` | `/sugerencias?tipo=nueva_ruta` | nada | propuestas de nuevas rutas | 200 | `Rutas`, `ProponerRuta` |
| `POST` | `/sugerencias` | `{ rutaId, autor, tipo, descripcion }` (sin `id`) | sugerencia creada con `id` generado por el servidor | 201 | `FormularioSugerencia` |

### Cómo levantar la API en local

Desde `app/`, instala dependencias y usa tres terminales:

```bash
npm ci
```

En la primera terminal, inicia la API propia:

```bash
npm run api
```

En la segunda terminal, inicia el intermediario de búsqueda geográfica:

```bash
npm run nominatim
```

En la tercera terminal, inicia React:

```bash
npm run dev
```

La API propia queda en `http://localhost:3001`, el intermediario en
`http://localhost:3002` y Vite normalmente en `http://localhost:5173`.
El intermediario local permite el origen `http://localhost:5173`.

### APIs públicas externas de Semana 11

| Dato | Valor |
|---|---|
| Nombre | Open-Meteo |
| URL base | `https://api.open-meteo.com/v1` |
| Endpoint que usaremos | `/forecast?latitude={latitud}&longitude={longitud}&current=temperature_2m,wind_speed_10m,weather_code&timezone=America/Santiago` |
| Requiere autenticación | No |
| Vista en que aparece | Inicio de React (`ClimaRuta` para Cerro Ñielol), `DetalleRuta` y Lugares del sitio HTML (`js/clima-rutas.js`). |
| Para qué le sirve al usuario | Consultar temperatura, viento y condición actual del cielo antes de visitar los lugares. |

#### Mapa y vista de calle: OpenStreetMap + KartaView

En las fichas de rutas con coordenadas, `MapaRuta` muestra el mapa base de OpenStreetMap y
enlaza a KartaView, antes llamado OpenStreetView, para explorar imágenes a nivel de calle
([referencia](https://wiki.openstreetmap.org/wiki/KartaView)). KartaView aporta la vista de calle;
no entrega las teselas del mapa.

| Dato | Valor |
|---|---|
| Mapa base | Leaflet con teselas de OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) |
| Vista de calle | KartaView (antes OpenStreetView / OpenStreetCam), [sitio oficial](https://kartaview.org/landing) |
| API de fotos de KartaView | No consultada por la aplicación; se abre el visor externo centrado en las coordenadas de la ruta. |
| Vista en que aparece | `DetalleRuta`, componente `MapaRuta` |
| Para qué le sirve al usuario | Ubicar la ruta en el mapa y abrir imágenes a nivel de calle cuando estén disponibles. |

### Segunda API pública externa — Nominatim (OpenStreetMap)

Nominatim permite buscar lugares públicos de Chile desde el mapa de Inicio y
desde **Proponer ruta**. La aplicación no consulta Nominatim directamente:
envía la búsqueda al intermediario Node.js de `app/servidor/nominatim.mjs`.

| Dato | Valor |
|---|---|
| URL base | `https://nominatim.openstreetmap.org` |
| Endpoint del proveedor | `GET /search` |
| Parámetros | `q`, `format=json`, `limit=1`, `countrycodes=cl`, `accept-language=es` |
| Datos utilizados | `display_name`, latitud y longitud del primer resultado |
| Autenticación | No requiere clave para este uso |
| Vistas | Inicio de React, `ProponerRuta` y el mapa compartido del sitio HTML |
| Mapa | Leaflet y teselas de OpenStreetMap; Nominatim solo busca ubicaciones |

El intermediario ofrece `GET /salud` y `POST /buscar-ubicacion`. Acepta consultas
de hasta 200 caracteres, limita cada instancia a una consulta externa por segundo
y conserva hasta 500 resultados (incluidas búsquedas sin coincidencias) durante
24 horas. Las respuestas HTTP 429 del proveedor suspenden nuevas consultas por
60 segundos. El intermediario restringe CORS a un origen exacto y exige HTTPS
para el proveedor configurable `NOMINATIM_SEARCH_URL`.

La [política de uso de Nominatim](https://operations.osmfoundation.org/policies/nominatim/)
limita el tráfico total de EcoRuta a una solicitud por segundo. Mantén una sola
instancia del intermediario y no envíes domicilios particulares ni datos personales
o confidenciales. Mapa y datos de OpenStreetMap se atribuyen a sus colaboradores y
se ofrecen bajo [ODbL](https://www.openstreetmap.org/copyright).

#### Configuración del intermediario

Para desarrollo, `npm run nominatim` escucha en el puerto `3002` y permite
`http://localhost:5173`; Vite usa ese endpoint local por defecto en modo desarrollo.
Para alojarlo en Render, `render.yaml` define Node.js 24 y los comandos de
comprobación e inicio. El intermediario desplegado está disponible en
`https://ecoruta-nominatim.onrender.com`; su endpoint de búsqueda es
`https://ecoruta-nominatim.onrender.com/buscar-ubicacion` y el endpoint de salud
es `/salud`. Render está configurado con `ECORUTA_ORIGEN=https://frpeo.github.io`.

El workflow de Pages lee `VITE_NOMINATIM_PROXY_URL` desde las variables del
repositorio GitHub; actualmente está configurada con la URL del endpoint de
búsqueda. Si se reemplaza el servicio, actualiza esa variable y `ECORUTA_ORIGEN`.
El servicio usa el plan gratuito de Render y puede suspenderse por inactividad;
la primera solicitud tras esa pausa puede tardar en responder. Si la variable
no está configurada en producción, el mapa base sigue disponible y la búsqueda
indica que el servicio no está configurado.

#### Mapa compartido en las portadas

El mapa buscable aparece en Inicio de React y en la portada HTML. Vite genera
`aplicacion/mapa.html`, que la portada HTML incorpora en un `iframe`; en local,
`js/mapa-inicio.js` carga la vista desde `http://localhost:5173/mapa.html`.
`ProponerRuta` reutiliza el mapa para seleccionar una ubicación y adjuntar sus
coordenadas a la descripción de la propuesta. El buscador solo consulta al
enviar el formulario, cancela solicitudes al salir de la vista y muestra estados
de carga, error y ausencia de resultados.

La publicación de GitHub Pages ejecuta `npm run build` en el workflow existente.
Para probar la salida localmente, ejecuta desde `app/`:

```bash
npm run build
npm run preview
```

Para registrar incidencias encontradas durante las pruebas, usa la plantilla
[`hallazgo-qa.md`](.github/ISSUE_TEMPLATE/hallazgo-qa.md); no incluyas datos
personales ni credenciales en las evidencias.
