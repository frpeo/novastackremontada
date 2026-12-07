import { useEffect, useState } from "react";
import ListaRutas from "../components/ListaRutas.jsx";
import { API_URL } from "../api.js";

export default function Rutas() {
  const [rutas, setRutas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [dificultad, setDificultad] = useState("todas");

  useEffect(() => {
    async function cargarRutas() {
      try {
        const respuesta = await fetch(`${API_URL}/rutas`);
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
        setRutas(await respuesta.json());
      } catch {
        setError("No se pudieron cargar las rutas. ¿Está corriendo la API?");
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
