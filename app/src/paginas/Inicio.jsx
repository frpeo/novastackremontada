import { useEffect, useState } from "react";
import { Link } from "react-router";
import BannerPrincipal from "../components/BannerPrincipal.jsx";
import ClimaPortada from "../components/ClimaPortada.jsx";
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
    <div className="portada-inicio">
      <BannerPrincipal
        titulo={<>Explora la <span>Araucanía</span></>}
        subtitulo="Naturaleza · Cultura · Aventura"
      />
      <section className="tarjeta-inicio eventos-inicio" id="eventos" aria-labelledby="titulo-eventos-inicio">
        <h2 id="titulo-eventos-inicio">Próximos eventos</h2>
        <ul>
          <li>
            <h3>Festival de Gastronomía Mapuche MOGEKONMEN</h3>
            <a href="../pages/eventos.html#evento-mogekonmen">
              Más información: 30 de octubre al 1 de noviembre de 2026 — Curarrehue, La Araucanía
            </a>
          </li>
          <li>
            <h3>EXPOSOFO 2026</h3>
            <a href="../pages/eventos.html#evento-exposofo">
              Más información: 19 al 22 de noviembre de 2026 — Parque SOFO, Temuco
            </a>
          </li>
          <li>
            <h3>Trekking Guiado</h3>
            <a href="../pages/eventos.html#evento-trekking">
              Fecha por confirmar — Senderos de La Araucanía. Información oficial pendiente.
            </a>
          </li>
        </ul>
        <a className="tarjeta-inicio__accion" href="../pages/eventos.html">Ver todos los eventos</a>
      </section>

      <ClimaPortada />

      <div className="inicio-mapa" id="mapa">
        <MapaExplorador />
      </div>

      <aside className="explorar-servicios-inicio">
        <section>
          <h2>Explorar La Araucanía</h2>
          <nav aria-label="Explorar La Araucanía">
            <ul>
              <li><a href="../pages/explorar.html#destinos"><strong>Destinos populares</strong><small>Lugares para visitar</small></a></li>
              <li><a href="../pages/explorar.html#actividades"><strong>Rutas y senderos</strong><small>Recorridos y naturaleza</small></a></li>
              <li><Link to="/emprendimientos"><strong>Emprendimientos locales</strong><small>Productos y negocios de la región</small></Link></li>
            </ul>
          </nav>
        </section>
        <section>
          <h2>Servicios para tu viaje</h2>
          <nav aria-label="Servicios turísticos">
            <ul className="servicios-inicio">
              <li><a href="../pages/servicios.html#alojamiento"><strong>Alojamiento</strong></a></li>
              <li><a href="../pages/servicios.html#transporte"><strong>Transporte</strong></a></li>
              <li><a href="../pages/gastronomia.html"><strong>Dónde comer</strong></a></li>
            </ul>
          </nav>
        </section>
      </aside>

      <section className="rutas-inicio" aria-label="Rutas destacadas">
        {cargando && <p className="estado" role="status">Cargando rutas…</p>}
        {error && <p className="estado error" role="alert">{error}</p>}
        {!cargando && !error && (
          <>
            <ListaRutas rutas={rutas.slice(0, 3)} titulo="Rutas destacadas" />
            <p className="inicio-enlace">
              <Link to="/rutas" className="boton">Ver todas las rutas</Link>
            </p>
          </>
        )}
      </section>

      <div className="sugerencias-inicio">
        <Sugerencias titulo="Sugerencias de la comunidad" mostrarFiltro />
        <Link to="/proponer-ruta" className="sugerencias-inicio__accion">
          Proponer una nueva ruta
        </Link>
      </div>
    </div>
  );
}
