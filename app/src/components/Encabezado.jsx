import { useState } from "react";
import { NavLink } from "react-router";

const paginasSitio = [
  { texto: "Sitio principal", href: "../index.html" },
  { texto: "Lugares de interés", href: "../pages/lugares.html" },
  { texto: "Clima", href: "../pages/clima.html" },
  { texto: "Eventos", href: "../pages/eventos.html" },
  { texto: "Explorar", href: "../pages/explorar.html" },
  { texto: "Guías de viaje", href: "../pages/guias.html" },
  { texto: "Servicios", href: "../pages/servicios.html" },
  { texto: "Gastronomía", href: "../pages/gastronomia.html" },
  { texto: "Emprendimientos", href: "../pages/emprendimientos.html" },
];

const paginasAplicacion = [
  { texto: "Rutas", to: "/rutas" },
  { texto: "Lugares de interés", to: "/lugares" },
  { texto: "Clima", to: "/clima" },
  { texto: "Eventos", to: "/eventos" },
  { texto: "Explorar", to: "/explorar" },
  { texto: "Guías de viaje", to: "/guias" },
  { texto: "Servicios", to: "/servicios" },
  { texto: "Emprendimientos", to: "/emprendimientos" },
  { texto: "Gastronomía", to: "/gastronomia" },
  { texto: "Proponer ruta", to: "/proponer-ruta" },
];

export default function Encabezado() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [categoriaAbierta, setCategoriaAbierta] = useState(null);
  const cerrarMenu = () => {
    setMenuAbierto(false);
    setCategoriaAbierta(null);
  };
  const alternarCategoria = (categoria) => (evento) => {
    evento.preventDefault();
    setCategoriaAbierta((actual) => actual === categoria ? null : categoria);
  };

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
        onClick={() => {
          setMenuAbierto((abierto) => !abierto);
          setCategoriaAbierta(null);
        }}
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
          <li className="navegacion-aplicacion">
            <details open={categoriaAbierta === "sitio"}>
              <summary
                aria-expanded={categoriaAbierta === "sitio"}
                onClick={alternarCategoria("sitio")}
              >
                Sitio
              </summary>
              <ul>
                {paginasSitio.map((pagina) => (
                  <li key={pagina.href}>
                    <a href={pagina.href} onClick={cerrarMenu}>{pagina.texto}</a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li className="navegacion-aplicacion">
            <details open={categoriaAbierta === "aplicacion"}>
              <summary
                aria-expanded={categoriaAbierta === "aplicacion"}
                onClick={alternarCategoria("aplicacion")}
              >
                Aplicación
              </summary>
              <ul>
                {paginasAplicacion.map((pagina) => (
                  <li key={pagina.to}>
                    <NavLink to={pagina.to} onClick={cerrarMenu}>{pagina.texto}</NavLink>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        </ul>
      </nav>
    </header>
  );
}
