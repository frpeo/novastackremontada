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
│
├── css/
│
├── img/
│
├── js/
│
└── pages/
```

### Descripción de los archivos y carpetas

- **`index.html`**: Página principal que presenta la información más importante de EcoRuta Temuco y los accesos a otras secciones.
- **`pages/`**: Carpeta destinada a las páginas HTML secundarias del sitio.
- **`css/`**: Archivos CSS utilizados para los estilos y el diseño adaptable a distintos dispositivos.
- **`img/`**: Imágenes y otros recursos visuales del sitio web.
- **`js/`**: Archivos JavaScript para las funcionalidades interactivas.
- **`README.md`**: Documentación general del proyecto.

## Tecnologías utilizadas en este html

- HTML5 / CSS3
- JavaScript / TypeScript
- (Framework a definir)
- (API consumida)

## Cómo ejecutar este proyecto

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

## Estado del proyecto:

- Sprint actual: Sprint 0 (Kickoff)
- Última actualización: (fecha)

## Tablero Kanban:

Enlace al tablero: todavianolohagoxd

## Enlace de despliegue:

https://frpeo.github.io/novastackremontada/

## Aplicación React y API pública

La aplicación está disponible desde el sitio estático en
[Aplicación](https://frpeo.github.io/novastackremontada/aplicacion/#/).
En el detalle de cada ruta se consultan observaciones de biodiversidad cercanas a sus coordenadas.

- **API:** iNaturalist API
- **URL base:** `https://api.inaturalist.org/v1`
- **Endpoint:** `GET /observations?lat={latitud}&lng={longitud}&radius=20&per_page=5&order=desc&order_by=observed_on&quality_grade=research`
- **Autenticación:** no requiere.
- **Vista:** detalle de una ruta con coordenadas.
- **Utilidad:** permite conocer especies observadas recientemente cerca del destino.

## API propia

Contrato técnico de Semana 11 elaborado el 7 de diciembre de 2026 a partir del modelo y las
operaciones presentes en la aplicación. La fecha de la reunión, los nombres y roles de quienes
participaron y las firmas deben ser confirmados por el equipo.

### Evidencia visual

- [Tabla del contrato y lista de chequeo](https://imgur.com/a/yes-U7oRxZ6)
- [Lista de firmas](https://imgur.com/a/Tf8dfnA)

### Recursos

| Recurso | La interfaz lo… | Vistas que lo usan | Para qué le sirve al usuario |
|---|---|---|---|
| `rutas` | solo lee | `Inicio`, `Rutas`, `DetalleRuta` | Explorar destinos, ver sus características y consultar su detalle. |
| `emprendimientos` | solo lee | `Emprendimientos` | Encontrar emprendimientos locales, su rubro y comuna. |
| `resenas` | lee, crea y borra | `DetalleRuta`, `Resenas`, `FormularioResena` | Leer opiniones de una ruta, publicar una reseña y borrar una propia. |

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

### Contrato

| Método | Endpoint | Envía el frontend | Responde la API | Código | Vista o componente |
|---|---|---|---|---|---|
| `GET` | `/rutas` | nada | arreglo de rutas | 200 | `Inicio`, `Rutas` |
| `GET` | `/rutas/:id` | nada | una ruta o respuesta vacía si no existe | 200 · 404 | `DetalleRuta` |
| `GET` | `/emprendimientos` | nada | arreglo de emprendimientos | 200 | `Emprendimientos` |
| `GET` | `/resenas?rutaId=:id` | nada | reseñas de esa ruta | 200 | `Resenas` |
| `POST` | `/resenas` | `{ rutaId, autor, nota, comentario }` (sin `id`) | reseña creada con `id` generado por el servidor | 201 | `FormularioResena` |
| `DELETE` | `/resenas/:id` | nada | objeto vacío | 200 | `Resenas` |

### Cómo levantar la API en local

Desde una terminal dentro de `app`, ejecuta:

```bash
npm install
npm run api
```

La API queda disponible en `http://localhost:3001`. En otra terminal, desde `app`, inicia el
frontend con `npm run dev`.

### APIs públicas externas de Semana 11

| Dato | Valor |
|---|---|
| Nombre | Open-Meteo |
| URL base | `https://api.open-meteo.com/v1` |
| Endpoint que usaremos | `/forecast?latitude={latitud}&longitude={longitud}&current=temperature_2m,wind_speed_10m,weather_code&timezone=America/Santiago` |
| Requiere autenticación | No |
| Vista en que aparece | `DetalleRuta`, componente `ClimaRuta` |
| Para qué le sirve al usuario | Consultar temperatura, viento y condición actual del cielo para orientarse antes de recorrer la ruta. |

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
