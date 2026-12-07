import { useState } from "react";
import ListaEmprendimientos from "../components/ListaEmprendimientos.jsx";
import { emprendimientos } from "../datos/emprendimientos.js";

export default function Emprendimientos() {
  const [comuna, setComuna] = useState("todas");
  const visibles =
    comuna === "todas"
      ? emprendimientos
      : emprendimientos.filter((item) => item.comuna === comuna);

  return (
    <>
      <div className="filtros" aria-label="Filtrar emprendimientos por comuna">
        {["todas", "Temuco", "Pucón"].map((opcion) => (
          <button
            type="button"
            key={opcion}
            aria-pressed={comuna === opcion}
            onClick={() => setComuna(opcion)}
          >
            {opcion}
          </button>
        ))}
      </div>
      <ListaEmprendimientos emprendimientos={visibles} />
    </>
  );
}
