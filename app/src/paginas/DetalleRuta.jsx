import { Link, useParams } from "react-router";
import TarjetaRuta from "../components/TarjetaRuta.jsx";
import { rutas } from "../datos/rutas.js";

export default function DetalleRuta() {
  const { id } = useParams();
  const ruta = rutas.find((item) => item.id === Number(id));

  if (!ruta) {
    return (
      <p className="lista">
        No existe una ruta con el número {id}.{" "}
        <Link to="/rutas">Volver al listado</Link>
      </p>
    );
  }

  return (
    <section className="detalle-ruta">
      <h1>Detalle de la ruta</h1>
      <TarjetaRuta
        id={ruta.id}
        nombre={ruta.nombre}
        imagen={ruta.imagen}
        alt={ruta.alt}
        distanciaKm={ruta.distanciaKm}
        dificultad={ruta.dificultad}
        accesible={ruta.accesible}
      />
      <Link to="/rutas" className="boton">Volver al listado</Link>
    </section>
  );
}
