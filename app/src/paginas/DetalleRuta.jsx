import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import BiodiversidadRuta from "../components/BiodiversidadRuta.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";
import FormularioSugerencia from "../components/FormularioSugerencia.jsx";
import MapaRuta from "../components/MapaRuta.jsx";
import Resenas from "../components/Resenas.jsx";
import Sugerencias from "../components/Sugerencias.jsx";
import { obtenerRuta } from "../api.js";

export default function DetalleRuta() {
  const { id } = useParams();
  const [ruta, setRuta] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [actualizacionSugerencias, setActualizacionSugerencias] = useState(0);

  useEffect(() => {
    async function cargarRuta() {
      try {
        setRuta(await obtenerRuta(id));
      } catch {
        setError("No se pudo cargar la ruta.");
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
      <div className="detalle-ruta__resumen">
        <article className="tarjeta-ruta detalle">
          <img src={ruta.imagen} alt={ruta.alt} />
          <h2>{ruta.nombre}</h2>
          <p>
            {Number.isFinite(ruta.distanciaKm)
              ? `${ruta.distanciaKm} km`
              : "Distancia por confirmar"}
            {" · dificultad "}
            {ruta.dificultad || "por confirmar"}
          </p>
          {ruta.accesible && <span className="sello">Accesible</span>}
          {ruta.descripcion && <p>{ruta.descripcion}</p>}
        </article>
        {Number.isFinite(ruta.latitud) && Number.isFinite(ruta.longitud) && (
          <MapaRuta
            nombre={ruta.nombre}
            latitud={ruta.latitud}
            longitud={ruta.longitud}
          />
        )}
      </div>
      {Number.isFinite(ruta.latitud) && Number.isFinite(ruta.longitud) && (
        <div className="detalle-ruta__complementos">
          <ClimaRuta
            key={ruta.id}
            latitud={ruta.latitud}
            longitud={ruta.longitud}
            rutaId={ruta.id}
            nombreLugar={ruta.nombre}
          />
          <BiodiversidadRuta
            key={`biodiversidad-${ruta.id}`}
            latitud={ruta.latitud}
            longitud={ruta.longitud}
          />
        </div>
      )}
      <Sugerencias
        rutaId={ruta.id}
        tipo="mejora"
        titulo="Mejoras sugeridas"
        actualizacion={actualizacionSugerencias}
      />
      <FormularioSugerencia
        tipo="mejora"
        rutaId={ruta.id}
        onCreada={() => setActualizacionSugerencias((actual) => actual + 1)}
      />
      <Resenas rutaId={ruta.id} />
      <Link to="/rutas" className="boton">Volver al listado</Link>
    </section>
  );
}
