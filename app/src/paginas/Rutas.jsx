import { useEffect, useState } from "react";
import { Link } from "react-router";
import ListaRutas from "../components/ListaRutas.jsx";
import Sugerencias from "../components/Sugerencias.jsx";
import { obtenerRutas } from "../api.js";
import "./Rutas.css";

export default function Rutas() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [dificultad, setDificultad] = useState("todas");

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

  const visibles =
    dificultad === "todas"
      ? rutas
      : rutas.filter((ruta) => ruta.dificultad === dificultad);

  return (
    <>
      <section className="pagina-rutas" aria-labelledby="titulo-catalogo-rutas">
        <header className="encabezado-rutas">
          <h1 id="titulo-catalogo-rutas">Catálogo de rutas</h1>
          <p>Explora La Araucanía y elige un recorrido según su dificultad.</p>
          <p className="nota-rutas">Rutas de ejemplo. Las distancias y duraciones son ilustrativas.</p>
        </header>
        {cargando && <p className="estado-rutas" role="status">Cargando rutas…</p>}
        {!cargando && error && <p className="estado-rutas error" role="alert">{error}</p>}
        {!cargando && !error && (
          <>
            <div className="filtros filtros-rutas" aria-label="Filtrar rutas por dificultad">
              {[
                { valor: "todas", etiqueta: "Todas" },
                { valor: "baja", etiqueta: "Baja" },
                { valor: "media", etiqueta: "Media" },
                { valor: "alta", etiqueta: "Alta" },
                { valor: "por confirmar", etiqueta: "Por confirmar" },
              ].map(({ valor, etiqueta }) => (
                <button
                  type="button"
                  key={valor}
                  aria-pressed={dificultad === valor}
                  onClick={() => setDificultad(valor)}
                >
                  {etiqueta}
                </button>
              ))}
            </div>
            <ListaRutas rutas={visibles} titulo="Todas las rutas" />
          </>
        )}
      </section>
      <p className="inicio-enlace">
        <Link to="/proponer-ruta" className="boton">Proponer una nueva ruta</Link>
      </p>
      <Sugerencias tipo="nueva_ruta" titulo="Propuestas de nuevas rutas" />
    </>
  );
}
