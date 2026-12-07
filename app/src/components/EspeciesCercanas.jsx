import { useEffect, useState } from "react";

const URL_OBSERVACIONES =
  "https://api.inaturalist.org/v1/observations?lat=-38.725&lng=-72.588&radius=2&quality_grade=research&photos=true&per_page=6&locale=es";

function mostrarFecha(fecha) {
  if (!fecha) return "Fecha no informada";

  const fechaLocal = new Date(`${fecha}T12:00:00`);
  if (Number.isNaN(fechaLocal.getTime())) return "Fecha no informada";

  return new Intl.DateTimeFormat("es-CL", { dateStyle: "long" }).format(fechaLocal);
}

export default function EspeciesCercanas() {
  const [observaciones, setObservaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarObservaciones() {
      try {
        const respuesta = await fetch(URL_OBSERVACIONES);
        if (!respuesta.ok) {
          throw new Error(`iNaturalist respondió ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        if (!Array.isArray(datos.results)) {
          throw new Error("iNaturalist devolvió una respuesta no válida.");
        }

        setObservaciones(
          datos.results.filter(
            (observacion) =>
              observacion.taxon?.name &&
              observacion.photos?.[0]?.url &&
              observacion.user?.login,
          ),
        );
      } catch {
        setError("No pudimos cargar las especies cercanas. Revisa tu conexión.");
      } finally {
        setCargando(false);
      }
    }

    cargarObservaciones();
  }, []);

  return (
    <section className="especies-cercanas" aria-labelledby="titulo-especies">
      <h2 id="titulo-especies">Naturaleza cerca de Temuco</h2>
      <p>Observaciones recientes de especies registradas a 2 km de la ciudad.</p>
      {cargando && <p className="estado" role="status">Cargando observaciones…</p>}
      {error && <p className="estado error" role="alert">{error}</p>}
      {!cargando && !error && observaciones.length === 0 && (
        <p>No hay observaciones con fotografías para mostrar en este momento.</p>
      )}
      {!cargando && !error && observaciones.length > 0 && (
        <ul className="grid-especies">
          {observaciones.map((observacion) => {
            const nombre = observacion.taxon.preferred_common_name || observacion.taxon.name;

            return (
              <li key={observacion.id} className="tarjeta-especie">
                <img
                  src={observacion.photos[0].url}
                  alt={`Fotografía de ${nombre}`}
                  loading="lazy"
                />
                <div>
                  <h3>{nombre}</h3>
                  {observacion.taxon.preferred_common_name && (
                    <p className="nombre-cientifico">{observacion.taxon.name}</p>
                  )}
                  <p>Observada: {mostrarFecha(observacion.observed_on)}</p>
                  <p>Fotografía: {observacion.user.login}</p>
                  <a href={observacion.uri} target="_blank" rel="noreferrer">
                    Ver observación
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="fuente-especies">
        Datos y fotografías de{" "}
        <a href="https://www.inaturalist.org/" target="_blank" rel="noreferrer">
          iNaturalist
        </a>
        .
      </p>
    </section>
  );
}
