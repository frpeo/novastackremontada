import { useEffect, useState } from "react";

const API_URL = "https://api.inaturalist.org/v1/observations";

function formatearFecha(fecha) {
  const valor = new Date(`${fecha}T00:00:00Z`);
  if (Number.isNaN(valor.getTime())) return fecha;

  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(valor);
}

export default function BiodiversidadRuta({ latitud, longitud }) {
  const [observaciones, setObservaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarObservaciones() {
      setCargando(true);
      setError("");
      setObservaciones([]);

      const url = new URL(API_URL);
      url.search = new URLSearchParams({
        lat: String(latitud),
        lng: String(longitud),
        radius: "20",
        per_page: "5",
        order: "desc",
        order_by: "observed_on",
        quality_grade: "research",
      });

      try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);

        const datos = await respuesta.json();
        if (!Array.isArray(datos.results)) {
          throw new Error("La API devolvió observaciones con un formato no válido.");
        }

        const resultados = datos.results.map((observacion) => {
          if (
            !Number.isInteger(observacion.id) ||
            typeof observacion.taxon?.name !== "string" ||
            typeof observacion.uri !== "string"
          ) {
            throw new Error("La API devolvió una observación incompleta.");
          }

          return {
            id: observacion.id,
            nombre: observacion.taxon.preferred_common_name || observacion.taxon.name,
            fecha: observacion.observed_on,
            url: observacion.uri,
          };
        });

        setObservaciones(resultados);
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error(error);
        setError("No pudimos cargar las observaciones de biodiversidad.");
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    }

    cargarObservaciones();
    return () => controlador.abort();
  }, [latitud, longitud]);

  const enlaceFuente = new URL("https://www.inaturalist.org/observations");
  enlaceFuente.search = new URLSearchParams({
    lat: String(latitud),
    lng: String(longitud),
    radius: "20",
  });

  return (
    <section className="biodiversidad-ruta" aria-labelledby="titulo-biodiversidad">
      <h3 id="titulo-biodiversidad">Biodiversidad cercana</h3>
      {cargando && <p role="status">Cargando observaciones…</p>}
      {error && <p className="biodiversidad-error" role="alert">{error}</p>}
      {!cargando && !error && observaciones.length === 0 && (
        <p>No hay observaciones recientes para esta ubicación.</p>
      )}
      {!cargando && !error && observaciones.length > 0 && (
        <ul>
          {observaciones.map((observacion) => (
            <li key={observacion.id}>
              <a href={observacion.url} target="_blank" rel="noreferrer">
                {observacion.nombre}
              </a>
              {observacion.fecha && (
                <span> · Observada el {formatearFecha(observacion.fecha)}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      <a href={enlaceFuente.href} target="_blank" rel="noreferrer">
        Ver observaciones en iNaturalist
      </a>
    </section>
  );
}
