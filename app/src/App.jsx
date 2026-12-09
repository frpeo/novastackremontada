import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";
import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Inicio from "./paginas/Inicio.jsx";
import Rutas from "./paginas/Rutas.jsx";
import DetalleRuta from "./paginas/DetalleRuta.jsx";
import Emprendimientos from "./paginas/Emprendimientos.jsx";
import ProponerRuta from "./paginas/ProponerRuta.jsx";
import NoEncontrada from "./paginas/NoEncontrada.jsx";
import MapaExplorador from "./components/MapaExplorador.jsx";
import Lugares from "./paginas/Lugares.jsx";
import Explorar from "./paginas/Explorar.jsx";
import Eventos from "./paginas/Eventos.jsx";
import Guias from "./paginas/Guias.jsx";
import Servicios from "./paginas/Servicios.jsx";
import Gastronomia from "./paginas/Gastronomia.jsx";
import Clima from "./paginas/Clima.jsx";

function DesplazarAlInicio() {
  const { pathname, hash, state, key } = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let id = state?.scrollTo;
      if (hash) {
        try {
          id = decodeURIComponent(hash.slice(1));
        } catch {
          id = hash.slice(1);
        }
      }

      const destino = id ? document.getElementById(id) : null;
      if (destino) {
        destino.focus({ preventScroll: true });
        const encabezado = document.querySelector(".navegacion-principal");
        const margen = (encabezado?.getBoundingClientRect().height ?? 0) + 12;
        window.scrollTo({
          top: window.scrollY + destino.getBoundingClientRect().top - margen,
          behavior: "auto",
        });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, state, key]);

  return null;
}

function App() {
  return (
    <>
      <Encabezado />
      {import.meta.env.PROD && !import.meta.env.VITE_API_URL && (
        <p className="aviso-publicacion" role="note">
          <strong>Estás viendo la versión publicada.</strong>{" "}
          El catálogo de rutas, las reseñas y las sugerencias funcionan en la versión local y se muestran en el Demo Day.
          {" "}El clima de Open-Meteo sí se consulta en vivo.
        </p>
      )}
      <main className="contenido-aplicacion">
        <DesplazarAlInicio />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route
            path="/mapa"
            element={
              <div className="pagina-mapa">
                <MapaExplorador />
              </div>
            }
          />
          <Route path="/rutas" element={<Rutas />} />
          <Route path="/rutas/:id" element={<DetalleRuta />} />
          <Route path="/emprendimientos" element={<Emprendimientos />} />
          <Route path="/proponer-ruta" element={<ProponerRuta />} />
          <Route path="/lugares" element={<Lugares />} />
          <Route path="/explorar" element={<Explorar />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/guias" element={<Guias />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/gastronomia" element={<Gastronomia />} />
          <Route path="/clima" element={<Clima />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </>
  );
}

export default App;
