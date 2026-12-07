import { useEffect, useState } from "react";

const ciudades = {
  temuco: { nombre: "Temuco", latitud: -38.7359, longitud: -72.5905 },
  pucon: { nombre: "Pucón", latitud: -39.2822, longitud: -71.9543 },
  villarrica: { nombre: "Villarrica", latitud: -39.2857, longitud: -72.2279 },
  cunco: { nombre: "Cunco", latitud: -38.9279, longitud: -72.027 },
  curacautin: { nombre: "Curacautín", latitud: -38.4333, longitud: -71.8833 },
  angol: { nombre: "Angol", latitud: -37.8, longitud: -72.7167 },
  lonquimay: { nombre: "Lonquimay", latitud: -38.4333, longitud: -71.2333 },
  melipeuco: { nombre: "Melipeuco", latitud: -38.85, longitud: -71.7 },
  carahue: { nombre: "Carahue", latitud: -38.7, longitud: -73.1667 },
};

function describirCielo(codigo) {
  if (codigo === 0) return "Despejado";
  if (codigo <= 3) return "Parcialmente nublado";
  if (codigo === 45 || codigo === 48) return "Niebla";
  if (codigo <= 57) return "Llovizna";
  if (codigo <= 67) return "Lluvia";
  if (codigo <= 77) return "Nieve";
  if (codigo <= 82) return "Chubascos";
  if (codigo >= 95) return "Tormenta";
  return "Condición del cielo desconocida";
}

export default function ClimaPortada() {
  const [ciudadId, setCiudadId] = useState("temuco");
  const [clima, setClima] = useState(null);
  const [estado, setEstado] = useState("Cargando clima…");
  const ciudad = ciudades[ciudadId];

  useEffect(() => {
    const controlador = new AbortController();
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.search = new URLSearchParams({
      latitude: ciudad.latitud,
      longitude: ciudad.longitud,
      current:
        "temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature,weather_code",
      timezone: "America/Santiago",
    });

    async function cargarClima() {
      setEstado("Cargando clima…");
      setClima(null);
      try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`Open-Meteo respondió ${respuesta.status}.`);
        const datos = await respuesta.json();
        const actual = datos.current;
        const valores = [
          actual?.temperature_2m,
          actual?.relative_humidity_2m,
          actual?.wind_speed_10m,
          actual?.apparent_temperature,
          actual?.weather_code,
        ];
        if (!valores.every(Number.isFinite)) {
          throw new Error("Open-Meteo devolvió datos de clima incompletos.");
        }

        setClima(actual);
        setEstado("Clima actualizado.");
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error(error);
        setEstado("No se pudo cargar el clima. Intenta más tarde.");
      }
    }

    cargarClima();
    return () => controlador.abort();
  }, [ciudad]);

  return (
    <article className="tarjeta-inicio clima-inicio" id="clima" aria-labelledby="titulo-clima-inicio">
      <h2 id="titulo-clima-inicio">Clima detallado</h2>
      <label htmlFor="ciudad-inicio">Ciudad</label>
      <select
        id="ciudad-inicio"
        value={ciudadId}
        onChange={(evento) => setCiudadId(evento.target.value)}
      >
        {Object.entries(ciudades).map(([id, opcion]) => (
          <option key={id} value={id}>{opcion.nombre}</option>
        ))}
      </select>
      <p className="clima-inicio__estado" role="status" aria-live="polite">{estado}</p>
      {clima && (
        <>
          <p className="clima-inicio__temperatura">{clima.temperature_2m} °C</p>
          <p className="clima-inicio__cielo">{describirCielo(clima.weather_code)}</p>
          <ul className="clima-inicio__detalles">
            <li>Humedad: {clima.relative_humidity_2m} %</li>
            <li>Viento: {clima.wind_speed_10m} km/h</li>
            <li>Sensación térmica: {clima.apparent_temperature} °C</li>
          </ul>
        </>
      )}
      <a className="clima-inicio__enlace" href="../pages/clima.html">Ver más</a>
    </article>
  );
}
