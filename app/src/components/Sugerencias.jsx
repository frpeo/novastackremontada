import { useEffect, useState } from "react";
import { obtenerSugerencias } from "../api.js";

export default function Sugerencias({
  rutaId,
  tipo,
  titulo = "Sugerencias",
  mostrarFiltro = false,
  actualizacion = 0,
}) {
  const [filtro, setFiltro] = useState("todas");
  const tipoConsulta =
    rutaId !== undefined ? undefined : tipo || (filtro === "todas" ? undefined : filtro);
  const claveConsulta = JSON.stringify([rutaId ?? null, tipoConsulta ?? null, actualizacion]);
  const [resultado, setResultado] = useState({
    clave: null,
    sugerencias: [],
    error: "",
  });
  const cargando = resultado.clave !== claveConsulta;
  const error = cargando ? "" : resultado.error;
  const sugerencias =
    cargando || error ? [] : resultado.sugerencias;

  useEffect(() => {
    let activa = true;
    obtenerSugerencias({ rutaId, tipo: tipoConsulta })
      .then((resultado) => {
        if (activa) {
          setResultado({
            clave: claveConsulta,
            sugerencias: resultado,
            error: "",
          });
        }
      })
      .catch((errorCarga) => {
        console.error(errorCarga);
        if (activa) {
          setResultado({
            clave: claveConsulta,
            sugerencias: [],
            error: "No se pudieron cargar las sugerencias.",
          });
        }
      });

    return () => {
      activa = false;
    };
  }, [rutaId, tipoConsulta, actualizacion, claveConsulta]);

  return (
    <section className="sugerencias" aria-labelledby={`titulo-sugerencias-${rutaId ?? tipo ?? "todas"}`}>
      <h3 id={`titulo-sugerencias-${rutaId ?? tipo ?? "todas"}`}>{titulo}</h3>
      {mostrarFiltro && (
        <label className="filtro-sugerencias">
          Filtrar propuestas{" "}
          <select
            value={filtro}
            onChange={(evento) => setFiltro(evento.target.value)}
          >
            <option value="todas">Todas</option>
            <option value="mejora">Mejoras</option>
            <option value="nueva_ruta">Nuevas rutas</option>
          </select>
        </label>
      )}
      {cargando && <p role="status">Cargando sugerencias…</p>}
      {error && <p className="estado error" role="alert">{error}</p>}
      {!cargando && !error && sugerencias.length === 0 && (
        <p>Aún no hay sugerencias.</p>
      )}
      {!cargando && !error && sugerencias.length > 0 && (
        <ul>
          {sugerencias.map((sugerencia) => (
            <li className="sugerencia" key={sugerencia.id}>
              <p>
                <strong>{sugerencia.autor}</strong>
                {" · "}
                {sugerencia.tipo === "mejora" ? "Mejora" : "Nueva ruta"}
              </p>
              <p>{sugerencia.descripcion}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
