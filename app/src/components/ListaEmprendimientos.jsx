import TarjetaEmprendimiento from "./TarjetaEmprendimiento.jsx";

export default function ListaEmprendimientos({ emprendimientos }) {
  return (
    <section
      className="lista-emprendimientos"
      aria-label="Lista de emprendimientos"
    >
      <div className="grid-emprendimientos">
        {emprendimientos.map((emprendimiento) => (
          <TarjetaEmprendimiento
            key={emprendimiento.id}
            ancla={emprendimiento.ancla}
            nombre={emprendimiento.nombre}
            categoria={emprendimiento.categoria}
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
