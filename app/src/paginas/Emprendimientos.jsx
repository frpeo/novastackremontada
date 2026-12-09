import { useEffect, useState } from "react";
import { Link } from "react-router";
import ListaEmprendimientos from "../components/ListaEmprendimientos.jsx";
import { obtenerEmprendimientos } from "../api.js";
import "./Emprendimientos.css";

const imagen = (archivo) => `${import.meta.env.BASE_URL}../img/emprendimientos/${archivo}`;

export default function Emprendimientos() {
  const [emprendimientos, setEmprendimientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [comuna, setComuna] = useState("todas");

  useEffect(() => {
    async function cargarEmprendimientos() {
      try {
        setEmprendimientos(await obtenerEmprendimientos());
      } catch {
        setError("No se pudieron cargar los emprendimientos.");
      } finally {
        setCargando(false);
      }
    }
    cargarEmprendimientos();
  }, []);

  const visibles =
    comuna === "todas"
      ? emprendimientos
      : emprendimientos.filter((item) => item.comuna === comuna);

  return (
    <div className="pagina-emprendimientos">
      <section className="emprendimientos-hero" aria-labelledby="titulo-emprendimientos">
        <img
          className="emprendimientos-hero__imagen"
          src={imagen("banner-emprendimientos.png")}
          alt=""
          aria-hidden="true"
        />
        <div className="emprendimientos-hero__contenido">
          <h1 id="titulo-emprendimientos">Emprendimientos locales</h1>
          <p>Descubre emprendimientos de La Araucanía, conoce sus productos y apoya el comercio local.</p>
        </div>
      </section>

      <section className="emprendimientos-catalogo" aria-labelledby="titulo-catalogo-emprendimientos">
        <header className="emprendimientos-catalogo__cabecera">
          <h2 id="titulo-catalogo-emprendimientos">Emprendimientos disponibles</h2>
          <p>Los siguientes emprendimientos son ficticios y sus datos serán reemplazados por información real.</p>
        </header>
        {cargando && <p className="emprendimientos-estado" role="status">Cargando emprendimientos…</p>}
        {!cargando && error && <p className="emprendimientos-estado error" role="alert">{error}</p>}
        {!cargando && !error && (
          <div className="filtros filtros-emprendimientos" aria-label="Filtrar emprendimientos por comuna">
            {["todas", "Temuco", "Pucón"].map((opcion) => (
              <button
                type="button"
                key={opcion}
                aria-pressed={comuna === opcion}
                onClick={() => setComuna(opcion)}
              >
                {opcion === "todas" ? "Todas" : opcion}
              </button>
            ))}
          </div>
        )}
        {!cargando && !error && (
          <ListaEmprendimientos
            emprendimientos={visibles}
            titulo=""
          />
        )}
      </section>

      <section className="emprendimientos-ubicacion" aria-labelledby="titulo-ubicacion-emprendimientos">
        <img
          className="emprendimientos-ubicacion__imagen"
          src={imagen("ubicacion-emprendimientos.png")}
          alt=""
          aria-hidden="true"
        />
        <h2 id="titulo-ubicacion-emprendimientos">Ubicación de los emprendimientos</h2>
        <p>Explora las diferentes zonas de La Araucanía donde se encuentran los emprendimientos locales.</p>
        <p>Mapa de ubicaciones disponible próximamente.</p>
        <Link to="/gastronomia">Ver restaurantes y cafeterías de La Araucanía</Link>
      </section>
    </div>
  );
}
