import Encabezado from "./components/Encabezado.jsx";
import BannerPrincipal from "./components/BannerPrincipal.jsx";
import ListaRutas from "./components/ListaRutas.jsx";
import ListaEmprendimientos from "./components/ListaEmprendimientos.jsx";
import PiePagina from "./components/PiePagina.jsx";
import { rutas } from "./datos/rutas.js";
import { emprendimientos } from "./datos/emprendimientos.js";

function App() {
  return (
    <>
      <Encabezado
        enlaces={["Inicio", "Lugares", "Emprendimientos", "Clima", "Eventos"]}
        paginaActual="Inicio"
      />
      <main>
        <BannerPrincipal
          titulo="Explora la Araucanía"
          subtitulo="Senderos y emprendimientos cerca de Temuco"
        />
        <ListaRutas rutas={rutas} />
        <ListaEmprendimientos emprendimientos={emprendimientos} />
      </main>
      <PiePagina />
    </>
  );
}

export default App;
