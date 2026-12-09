export default function TarjetaEmprendimiento({
  ancla,
  nombre,
  categoria,
  comuna,
  productos,
  rangoPrecios,
  contacto,
  sustentabilidad,
  imagen,
  alt,
}) {
  return (
    <article className="tarjeta-emprendimiento" id={ancla}>
      {imagen && (
        <figure className="tarjeta-emprendimiento__figura">
          <img src={imagen} alt={alt} />
          <figcaption>{categoria}</figcaption>
        </figure>
      )}
      <div className="tarjeta-emprendimiento__contenido">
        <h3>{nombre}</h3>
        <p><strong>Ubicación:</strong> {comuna}, La Araucanía</p>
        <p><strong>Productos:</strong> {productos}</p>
        <p><strong>Rango de precios:</strong> {rangoPrecios}</p>
        <p><strong>Contacto:</strong> {contacto}</p>
        <p className="sustentabilidad">
          <strong>Sustentabilidad:</strong> {sustentabilidad}
        </p>
      </div>
    </article>
  );
}
