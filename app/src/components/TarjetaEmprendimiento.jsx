export default function TarjetaEmprendimiento({
  nombre,
  rubro,
  comuna,
  imagen,
  alt,
}) {
  return (
    <article className="tarjeta-emprendimiento">
      {imagen && <img src={imagen} alt={alt} />}
      <h3>{nombre}</h3>
      <p>{rubro}</p>
      <p>{comuna}</p>
    </article>
  );
}
