import { useEffect, useState } from "react";

function describirCielo(codigo) {
  if (codigo === 0) return "Despejado";
  if (codigo >= 1 && codigo <= 3) return "Parcialmente nublado a nublado";
  if (codigo === 45 || codigo === 48) return "Niebla";
  if (codigo >= 51 && codigo <= 57) return "Llovizna";
  if (codigo >= 61 && codigo <= 67) return "Lluvia";
  if (codigo >= 71 && codigo <= 77) return "Nieve";
  if (codigo >= 80 && codigo <= 82) return "Chubascos";
  if (codigo >= 95 && codigo <= 99) return "Tormenta";
  return "Condición del cielo desconocida";
}

function mostrarAviso(clima) {
  if (clima.temperature_2m < 8) return "Hace frío: lleva abrigo.";
  else if (clima.wind_speed_10m > 40) return "Viento fuerte: evita los miradores.";
  else return "Buen momento para salir.";
}

export default function ClimaRuta({ latitud, longitud, rutaId, nombreLugar }) {
  const [estado, setEstado] = useState("Cargando clima…");
  const [clima, setClima] = useState(null);
  const [mostrarDetalle, setMostrarDetalle] = useState(false);
  const idDetalle = `detalle-clima-${rutaId}`;

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarClima() {
      setEstado("Cargando clima…");
      setClima(null);

      const url = new URL("https://api.open-meteo.com/v1/forecast");
      url.search = new URLSearchParams({
        latitude: latitud,
        longitude: longitud,
        current: "temperature_2m,wind_speed_10m,weather_code",
        timezone: "America/Santiago",
      });

      try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);

        const datos = await respuesta.json();
        const actual = datos.current;
        if (
          !actual ||
          !Number.isFinite(actual.temperature_2m) ||
          !Number.isFinite(actual.wind_speed_10m) ||
          !Number.isFinite(actual.weather_code)
        ) {
          throw new Error("La API devolvió datos de clima incompletos.");
        }

        setClima(actual);
        setEstado("Clima actualizado.");
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error(error);
        setEstado("No pudimos cargar el clima.");
      }
    }

    cargarClima();
    return () => controlador.abort();
  }, [latitud, longitud]);

  return (
    <section className="clima-ruta" aria-labelledby={`titulo-clima-${rutaId}`}>
      <h3 id={`titulo-clima-${rutaId}`}>
        Clima {nombreLugar ? `en ${nombreLugar}` : "en la ruta"}
      </h3>
      <p className="clima-estado" role="status" aria-live="polite">{estado}</p>
      <button
        type="button"
        className="clima-toggle"
        aria-expanded={mostrarDetalle}
        aria-controls={idDetalle}
        onClick={() => setMostrarDetalle((visible) => !visible)}
      >
        {mostrarDetalle ? "Ocultar detalle del clima" : "Mostrar detalle del clima"}
      </button>
      <div id={idDetalle} hidden={!mostrarDetalle}>
        {clima && (
          <>
            <p>Temperatura: <strong>{clima.temperature_2m} °C</strong></p>
            <p>Viento: <strong>{clima.wind_speed_10m} km/h</strong></p>
            <p>Cielo: <strong>{describirCielo(clima.weather_code)}</strong></p>
            <p className="clima-aviso">{mostrarAviso(clima)}</p>
          </>
        )}
      </div>
    </section>
  );
}
