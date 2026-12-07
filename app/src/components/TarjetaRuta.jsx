export default function TarjetaRuta({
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
    </article>
  );
}
