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
