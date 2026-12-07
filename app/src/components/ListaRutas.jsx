import TarjetaRuta from "./TarjetaRuta.jsx";

export default function ListaRutas({ rutas }) {
  return (
    <section className="lista-rutas" aria-labelledby="titulo-rutas">
      <h2 id="titulo-rutas">Lugares y rutas de interés</h2>
      <div className="grid-rutas">
        {rutas.map((ruta) => (
          <TarjetaRuta
            key={ruta.id}
            nombre={ruta.nombre}
            imagen={ruta.imagen}
            alt={ruta.alt}
            distanciaKm={ruta.distanciaKm}
            dificultad={ruta.dificultad}
            accesible={ruta.accesible}
          />
        ))}
      </div>
    </section>
  );
}
