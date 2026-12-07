import cerroNielol from "../assets/cerro-nielol.png";
import museo from "../assets/museo-regional-araucania.png";
import pabellon from "../assets/pabellon-araucania.jpg";
import parqueNacional from "../assets/parque-nacional.png";

export const rutas = [
  {
    id: 1,
    nombre: "Cerro Ñielol",
    imagen: cerroNielol,
    alt: "Cerro Ñielol en Temuco",
    distanciaKm: 4,
    dificultad: "baja",
    accesible: true,
  },
  {
    id: 2,
    nombre: "Museo Regional de la Araucanía",
    imagen: museo,
    alt: "Museo Regional de La Araucanía",
    distanciaKm: 5,
    dificultad: "baja",
    accesible: true,
  },
  {
    id: 3,
    nombre: "Pabellón Araucanía",
    imagen: pabellon,
    alt: "Pabellón Araucanía en Temuco",
    distanciaKm: 3,
    dificultad: "baja",
    accesible: true,
  },
  {
    id: 4,
    nombre: "Parque Nacional",
    imagen: parqueNacional,
    alt: "Imagen provisional de un parque nacional",
    distanciaKm: 0,
    dificultad: "media",
    accesible: false,
  },
];
