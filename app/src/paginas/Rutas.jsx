import { useState } from "react";
import ListaRutas from "../components/ListaRutas.jsx";
import { rutas } from "../datos/rutas.js";

export default function Rutas() {
  const [dificultad, setDificultad] = useState("todas");
  const visibles =
    dificultad === "todas"
      ? rutas
      : rutas.filter((ruta) => ruta.dificultad === dificultad);

  return (
    <>
      <div className="filtros" aria-label="Filtrar rutas por dificultad">
        {["todas", "baja", "media"].map((opcion) => (
          <button
            type="button"
            key={opcion}
            aria-pressed={dificultad === opcion}
            onClick={() => setDificultad(opcion)}
          >
            {opcion}
          </button>
        ))}
      </div>
      <ListaRutas rutas={visibles} titulo="Todas las rutas" />
    </>
  );
}
