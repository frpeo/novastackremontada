import { useState } from "react";
import { NavLink } from "react-router";

const paginasAplicacion = [
  { texto: "Rutas", to: "/rutas" },
  { texto: "Proponer ruta", to: "/proponer-ruta" },
  { texto: "Mapa", to: "/mapa" },
  { texto: "Lugares de interés", to: "/lugares" },
  { texto: "Clima", to: "/clima" },
  { texto: "Eventos", to: "/eventos" },
  { texto: "Explorar", to: "/explorar" },
  { texto: "Guías de viaje", to: "/guias" },
  { texto: "Servicios", to: "/servicios" },
  { texto: "Emprendimientos", to: "/emprendimientos" },
  { texto: "Gastronomía", to: "/gastronomia" },
];

export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className={`navegacion-principal${menuAbierto ? " menu-abierto" : ""}`}>
      <NavLink className="logo" to="/" aria-label="EcoRuta - Ir al inicio" onClick={cerrarMenu}>
        EcoRuta
      </NavLink>
      <button
        className="menu-boton"
        type="button"
        aria-expanded={menuAbierto}
        aria-controls="menu-principal"
        aria-label={menuAbierto ? "Cerrar menú principal" : "Abrir menú principal"}
        onClick={() => setMenuAbierto((abierto) => !abierto)}
      >
        <span aria-hidden="true">{menuAbierto ? "×" : "☰"}</span>
      </button>
      <nav id="menu-principal" aria-label="Navegación principal">
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? "activo" : "")} onClick={cerrarMenu}>
              Inicio
            </NavLink>
          </li>
          {paginasAplicacion.map((pagina) => (
            <li key={pagina.to}>
              <NavLink
                to={pagina.to}
                className={({ isActive }) => (isActive ? "activo" : "")}
                onClick={cerrarMenu}
              >
                {pagina.texto}
              </NavLink>
            </li>
          ))}
          <li>
            <a href="../index.html" onClick={cerrarMenu}>Sitio</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
