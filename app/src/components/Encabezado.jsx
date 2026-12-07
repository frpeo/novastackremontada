import { NavLink } from "react-router";

const enlaces = [
  { texto: "Inicio", ruta: "/" },
  { texto: "Rutas", ruta: "/rutas" },
  { texto: "Emprendimientos", ruta: "/emprendimientos" },
  { texto: "Proponer ruta", ruta: "/proponer-ruta" },
];

export default function Encabezado() {
  return (
    <header className="navegacion-principal">
      <NavLink className="logo" to="/" aria-label="EcoRuta - Ir al inicio">
        EcoRuta
      </NavLink>
      <nav id="menu-principal" aria-label="Navegación principal">
        <ul>
          {enlaces.map((enlace) => (
            <li key={enlace.ruta}>
              <NavLink
                to={enlace.ruta}
                end={enlace.ruta === "/"}
                className={({ isActive }) => (isActive ? "activo" : "")}
              >
                {enlace.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
