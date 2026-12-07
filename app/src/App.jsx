import { Routes, Route } from "react-router";
import Encabezado from "./components/Encabezado.jsx";
import PiePagina from "./components/PiePagina.jsx";
import Inicio from "./paginas/Inicio.jsx";
import Rutas from "./paginas/Rutas.jsx";
import DetalleRuta from "./paginas/DetalleRuta.jsx";
import Emprendimientos from "./paginas/Emprendimientos.jsx";
import ProponerRuta from "./paginas/ProponerRuta.jsx";
import NoEncontrada from "./paginas/NoEncontrada.jsx";
import MapaExplorador from "./components/MapaExplorador.jsx";

function App() {
  return (
    <>
      <Encabezado />
      {import.meta.env.PROD && !import.meta.env.VITE_API_URL && (
        <p className="aviso-publicacion" role="note">
          Versión publicada: las reseñas y sugerencias se guardan solo en este navegador y no se comparten con otros visitantes.
        </p>
      )}
      <main className="contenido-aplicacion">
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
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <PiePagina />
    </>
  );
}

export default App;
