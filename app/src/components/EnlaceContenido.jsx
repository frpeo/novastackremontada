import { Link, useLocation } from "react-router";
import { destinoReact } from "../componentesNavegacion.js";

export default function EnlaceContenido({ href, children, ...props }) {
  const { pathname } = useLocation();
  const destino = destinoReact(href, pathname);
  return destino ? <Link to={destino} {...props}>{children}</Link>
    : <a href={href.startsWith("pages/") ? `../${href}` : href} {...props}>{children}</a>;
}
