import { Link } from "react-router";

export default function TarjetaRuta({
  id,
  nombre,
  imagen,
  alt,
  distanciaKm,
  dificultad,
  accesible,
}) {
  return (
    <article className="tarjeta-ruta">
      <img src={imagen} alt={alt} />
      <h3>{nombre}</h3>
      <p>{distanciaKm} km · dificultad {dificultad}</p>
      {accesible && <span className="sello">Accesible</span>}
      {id && <Link className="tarjeta-ver" to={`/rutas/${id}`}>Ver ruta</Link>}
    </article>
  );
}
