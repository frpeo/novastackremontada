import { Link } from "react-router";
import BannerPrincipal from "../components/BannerPrincipal.jsx";
import ListaRutas from "../components/ListaRutas.jsx";
import { rutas } from "../datos/rutas.js";

export default function Inicio() {
  return (
    <>
      <BannerPrincipal
        titulo="Explora la Araucanía"
        subtitulo="Senderos y emprendimientos cerca de Temuco"
      />
      <ListaRutas rutas={rutas.slice(0, 3)} titulo="Rutas destacadas" />
      <p className="inicio-enlace">
        <Link to="/rutas" className="boton">Ver todas las rutas</Link>
      </p>
    </>
  );
}
