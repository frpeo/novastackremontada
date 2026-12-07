export default function Encabezado({ enlaces, paginaActual }) {
  return (
    <header className="navegacion-principal">
      <a className="logo" href="#" aria-label="EcoRuta - Ir al inicio">
        EcoRuta
      </a>
      <nav id="menu-principal" aria-label="Navegación principal">
        <ul>
          {enlaces.map((enlace) => (
            <li key={enlace}>
              <a
                href="#"
                className={enlace === paginaActual ? "activo" : ""}
                aria-current={enlace === paginaActual ? "page" : undefined}
              >
                {enlace}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
