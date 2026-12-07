import { useEffect, useState } from "react";
import { Link } from "react-router";
import BannerPrincipal from "../components/BannerPrincipal.jsx";
import ClimaRuta from "../components/ClimaRuta.jsx";
import ListaRutas from "../components/ListaRutas.jsx";
import MapaExplorador from "../components/MapaExplorador.jsx";
import Sugerencias from "../components/Sugerencias.jsx";
import { obtenerRutas } from "../api.js";

export default function Inicio() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarRutas() {
      try {
        setRutas(await obtenerRutas());
      } catch {
        setError("No se pudieron cargar las rutas.");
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
      <ClimaRuta
        rutaId="inicio"
        latitud={-38.71708}
        longitud={-72.58328}
        nombreLugar="el Cerro Ñielol"
      />
      <MapaExplorador />
      <Sugerencias titulo="Sugerencias de la comunidad" mostrarFiltro />
    </>
  );
}
