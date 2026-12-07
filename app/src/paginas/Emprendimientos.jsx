import { useEffect, useState } from "react";
import ListaEmprendimientos from "../components/ListaEmprendimientos.jsx";
import { API_URL } from "../api.js";

export default function Emprendimientos() {
  const [emprendimientos, setEmprendimientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [comuna, setComuna] = useState("todas");

  useEffect(() => {
    async function cargarEmprendimientos() {
      try {
        const respuesta = await fetch(`${API_URL}/emprendimientos`);
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
        setEmprendimientos(await respuesta.json());
      } catch {
        setError("No se pudieron cargar los emprendimientos. ¿Está corriendo la API?");
      } finally {
        setCargando(false);
      }
    }
    cargarEmprendimientos();
  }, []);

  if (cargando) return <p className="lista estado" role="status">Cargando emprendimientos…</p>;
  if (error) return <p className="lista estado error" role="alert">{error}</p>;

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
