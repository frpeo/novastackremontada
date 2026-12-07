import { useEffect, useState } from "react";
import ListaRutas from "../components/ListaRutas.jsx";
import { obtenerRutas } from "../api.js";

export default function Rutas() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [dificultad, setDificultad] = useState("todas");

  useEffect(() => {
    async function cargarRutas() {
      try {
        setRutas(await obtenerRutas());
      } catch {
        setError("No se pudieron cargar las rutas.");
      } finally {
        setCargando(false);
      }
    }
    cargarRutas();
  }, []);

  if (cargando) return <p className="lista estado" role="status">Cargando rutas…</p>;
  if (error) return <p className="lista estado error" role="alert">{error}</p>;

  const visibles =
    dificultad === "todas"
      ? rutas
      : rutas.filter((ruta) => ruta.dificultad === dificultad);

  return (
    <>
      <div className="filtros" aria-label="Filtrar rutas por dificultad">
        {["todas", "baja", "media", "por confirmar"].map((opcion) => (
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
