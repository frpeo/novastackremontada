import { EN_PUBLICACION } from "../api.js";

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION) return null;

  return (
    <p className="aviso-publicacion" role="note">
      Estás viendo la versión publicada. Las rutas y los emprendimientos vienen con la
      aplicación. Las reseñas se guardan solo en este navegador y no se comparten entre
      visitantes. iNaturalist sí muestra observaciones en vivo.
    </p>
  );
}
