import TarjetaEmprendimiento from "./TarjetaEmprendimiento.jsx";

export default function ListaEmprendimientos({
  emprendimientos,
  titulo = "Emprendimientos locales",
}) {
  return (
    <section
      className="lista-emprendimientos"
      aria-label={titulo || "Lista de emprendimientos"}
    >
      {titulo && <h2>{titulo}</h2>}
      <div className="grid-emprendimientos">
        {emprendimientos.map((emprendimiento) => (
          <TarjetaEmprendimiento
            key={emprendimiento.id}
            nombre={emprendimiento.nombre}
            rubro={emprendimiento.rubro}
            comuna={emprendimiento.comuna}
            productos={emprendimiento.productos}
            rangoPrecios={emprendimiento.rangoPrecios}
            contacto={emprendimiento.contacto}
            sustentabilidad={emprendimiento.sustentabilidad}
            imagen={emprendimiento.imagen}
            alt={emprendimiento.alt}
          />
        ))}
      </div>
    </section>
  );
}
