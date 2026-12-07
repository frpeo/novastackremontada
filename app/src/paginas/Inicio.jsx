import { useEffect, useState } from "react";
import { Link } from "react-router";
import BannerPrincipal from "../components/BannerPrincipal.jsx";
import ListaRutas from "../components/ListaRutas.jsx";
import { API_URL } from "../api.js";

export default function Inicio() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarRutas() {
      try {
        const respuesta = await fetch(`${API_URL}/rutas`);
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
        setRutas(await respuesta.json());
      } catch {
        setError("No se pudieron cargar las rutas. ¿Está corriendo la API?");
      } finally {
        setCargando(false);
      }
    }
    cargarRutas();
  }, []);

  return (
    <>
      <BannerPrincipal
        titulo="Explora la Araucanía"
        subtitulo="Senderos y emprendimientos cerca de Temuco"
      />
      {cargando && <p className="lista estado" role="status">Cargando rutas…</p>}
      {error && <p className="lista estado error" role="alert">{error}</p>}
      {!cargando && !error && (
        <ListaRutas rutas={rutas.slice(0, 3)} titulo="Rutas destacadas" />
      )}
      <p className="inicio-enlace">
        <Link to="/rutas" className="boton">Ver todas las rutas</Link>
      </p>
    </>
  );
}
