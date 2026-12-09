export default function TarjetaEmprendimiento({
  nombre,
  rubro,
  comuna,
  productos,
  rangoPrecios,
  contacto,
  sustentabilidad,
  imagen,
  alt,
}) {
  return (
    <article className="tarjeta-emprendimiento">
      {imagen && <img src={imagen} alt={alt} />}
      <div className="tarjeta-emprendimiento__contenido">
        <p className="tarjeta-emprendimiento__rubro">{rubro}</p>
        <h3>{nombre}</h3>
        <dl className="tarjeta-emprendimiento__detalles">
          <div>
            <dt>Ubicación</dt>
            <dd>{comuna}, La Araucanía</dd>
          </div>
          <div>
            <dt>Productos</dt>
            <dd>{productos}</dd>
          </div>
          <div>
            <dt>Rango de precios</dt>
            <dd>{rangoPrecios}</dd>
          </div>
          <div>
            <dt>Contacto</dt>
            <dd>{contacto}</dd>
          </div>
        </dl>
        <p className="tarjeta-emprendimiento__sustentabilidad">
          <strong>Sustentabilidad:</strong> {sustentabilidad}
        </p>
      </div>
    </article>
  );
}
