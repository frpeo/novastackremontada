import { useState } from "react";
import { NavLink } from "react-router";

const paginasSitio = [
  { texto: "Lugares de interés", href: "../pages/lugares.html" },
  { texto: "Clima", href: "../pages/clima.html" },
  { texto: "Eventos", href: "../pages/eventos.html" },
  { texto: "Explorar", href: "../pages/explorar.html" },
  { texto: "Guías de viaje", href: "../pages/guias.html" },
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
          <li>
            <NavLink to="/mapa" className={({ isActive }) => (isActive ? "activo" : "")} onClick={cerrarMenu}>
              Mapa
            </NavLink>
          </li>
          {paginasSitio.map((pagina) => (
            <li key={pagina.href}>
              <a href={pagina.href} onClick={cerrarMenu}>{pagina.texto}</a>
            </li>
          ))}
          <li className="navegacion-aplicacion">
            <details>
              <summary>Aplicación</summary>
              <ul>
                <li><NavLink to="/rutas" onClick={cerrarMenu}>Rutas</NavLink></li>
                <li><NavLink to="/emprendimientos" onClick={cerrarMenu}>Emprendimientos</NavLink></li>
                <li><NavLink to="/proponer-ruta" onClick={cerrarMenu}>Proponer ruta</NavLink></li>
              </ul>
            </details>
          </li>
        </ul>
      </nav>
    </header>
  );
}
