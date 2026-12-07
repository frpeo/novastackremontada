import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Resenas from "../components/Resenas.jsx";
import { API_URL } from "../api.js";

export default function DetalleRuta() {
  const { id } = useParams();
  const [ruta, setRuta] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarRuta() {
      try {
        const respuesta = await fetch(`${API_URL}/rutas/${id}`);
        if (respuesta.status === 404) {
          setRuta(null);
          return;
        }
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
        setRuta(await respuesta.json());
      } catch {
        setError("No se pudo cargar la ruta. ¿Está corriendo la API?");
      } finally {
        setCargando(false);
      }
    }
    cargarRuta();
  }, [id]);

  if (cargando) return <p className="lista estado" role="status">Cargando ruta…</p>;
  if (error) return <p className="lista estado error" role="alert">{error}</p>;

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
      <article className="tarjeta-ruta detalle">
        <img src={ruta.imagen} alt={ruta.alt} />
        <h2>{ruta.nombre}</h2>
        <p>{ruta.distanciaKm} km · dificultad {ruta.dificultad}</p>
        {ruta.accesible && <span className="sello">Accesible</span>}
        {ruta.descripcion && <p>{ruta.descripcion}</p>}
      </article>
      <Resenas rutaId={ruta.id} />
      <Link to="/rutas" className="boton">Volver al listado</Link>
    </section>
  );
}
