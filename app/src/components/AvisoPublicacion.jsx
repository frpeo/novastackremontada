import { EN_PUBLICACION } from "../api.js";

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION) return null;

  return (
    <p className="aviso-publicacion" role="note">
      Estás viendo la versión publicada. Rutas, emprendimientos y reseñas dependen de la
      API propia, disponible en local y para la demostración. Las observaciones de
      iNaturalist sí están en vivo.
    </p>
  );
}
