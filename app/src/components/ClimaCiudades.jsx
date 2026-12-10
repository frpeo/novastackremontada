import { useEffect, useId, useState } from "react";
import { ciudades, urlClima, validarClima, describirCielo } from "../datos/clima.js";
import "./ClimaCiudades.css";

function iconoCielo(codigo) {
  if (codigo === 0) return "☀️";
  if (codigo >= 1 && codigo <= 3) return "⛅";
  if (codigo === 45 || codigo === 48) return "🌫️";
  if (codigo >= 51 && codigo <= 67) return "🌧️";
  if (codigo >= 71 && codigo <= 77) return "🌨️";
  if (codigo >= 80 && codigo <= 82) return "🌦️";
  if (codigo === 85 || codigo === 86) return "🌨️";
  if (codigo >= 95 && codigo <= 99) return "⛈️";
  return "🌡️";
}

export default function ClimaCiudades() {
  const id = useId();
  const [codigo, setCodigo] = useState("temuco");
  const [intento, setIntento] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const ciudad = ciudades.find((item) => item.codigo === codigo) ?? ciudades[0];
  const clave = `${ciudad.codigo}:${intento}`;

  useEffect(() => {
    const controlador = new AbortController();
    const vida = new AbortController();
    const limite = setTimeout(() => controlador.abort(), 15000);
    async function consultar() {
      try {
        const res = await fetch(urlClima(ciudad), { signal: controlador.signal });
        if (!res.ok) throw new Error(`Open-Meteo respondió ${res.status}`);
        const datos = validarClima(await res.json());
        if (!vida.signal.aborted) setRespuesta({ clave, datos });
      } catch {
        if (!vida.signal.aborted) setRespuesta({ clave, error: "No pudimos cargar el clima y el pronóstico. Revisa tu conexión o vuelve a intentarlo." });
      } finally { clearTimeout(limite); }
    }
    consultar();
    return () => { vida.abort(); clearTimeout(limite); controlador.abort(); };
  }, [ciudad, clave]);

  const resultado = respuesta?.clave === clave ? respuesta : null;
  const datos = resultado?.datos;
  const estadoActual = datos
    ? describirCielo(datos.actual.weather_code)
    : resultado?.error
      ? "Clima no disponible"
      : "Cargando";

  return (
    <div className="clima-ciudades">
      <section className="clima-ciudades__selector" aria-labelledby={`${id}-selector`}>
        <h2 id={`${id}-selector`}>Seleccionar ciudad</h2>
        <label htmlFor={`${id}-ciudad`}>Ciudad</label>
        <select id={`${id}-ciudad`} value={codigo} onChange={(event) => setCodigo(event.target.value)}>
          {ciudades.map((item) => <option key={item.codigo} value={item.codigo}>{item.nombre}</option>)}
        </select>
        {!resultado && <p className="clima-ciudades__nota" role="status">Cargando clima…</p>}
        {resultado?.error && <p className="clima-ciudades__nota" role="alert">{resultado.error}</p>}
        {datos && <p className="clima-ciudades__nota" role="status">Clima actualizado para {ciudad.nombre}.</p>}
        <p className="clima-ciudades__fuente">
          Datos de <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>.
        </p>
      </section>

      <section className="clima-ciudades__actual" aria-labelledby={`${id}-actual`}>
        <h2 id={`${id}-actual`}>Clima actual</h2>
        <div className="clima-ciudades__principal">
          <span
            className="clima-ciudades__icono-actual"
            role="img"
            aria-label={datos ? describirCielo(datos.actual.weather_code) : estadoActual}
          >
            {datos ? iconoCielo(datos.actual.weather_code) : resultado?.error ? "🌡️" : "⏳"}
          </span>
          <p className="clima-ciudades__temperatura">
            {datos ? Math.round(datos.actual.temperature_2m) : "--"}
            <span>°C</span>
          </p>
          <div>
            <p className="clima-ciudades__estado">{estadoActual}</p>
            <p className="clima-ciudades__lugar">{ciudad.nombre}, hoy</p>
          </div>
        </div>
        {datos && (
          <dl className="clima-ciudades__detalles">
            <div>
              <dt>Humedad</dt>
              <dd>{Math.round(datos.actual.relative_humidity_2m)} %</dd>
            </div>
            <div>
              <dt>Viento</dt>
              <dd>{Math.round(datos.actual.wind_speed_10m)} km/h</dd>
            </div>
            <div>
              <dt>Sensación térmica</dt>
              <dd>{Math.round(datos.actual.apparent_temperature)} °C</dd>
            </div>
          </dl>
        )}
        {resultado?.error && (
          <button type="button" onClick={() => setIntento((valor) => valor + 1)}>
            Reintentar clima
          </button>
        )}
      </section>

      <section className="clima-ciudades__pronostico-panel" aria-labelledby={`${id}-pronostico`}>
        <h2 id={`${id}-pronostico`}>Pronóstico</h2>
        {datos ? (
          <ul className="clima-ciudades__pronostico">
            {datos.pronostico.map((dia, i) => (
              <li className="clima-ciudades__dia" key={dia.fecha}>
                <h3>{["Hoy", "Mañana", "Pasado mañana"][i]}</h3>
                <span className="clima-ciudades__icono-dia" aria-hidden="true">
                  {iconoCielo(dia.codigo)}
                </span>
                <p className="clima-ciudades__estado-dia">{describirCielo(dia.codigo)}</p>
                <p className="clima-ciudades__temperaturas-dia">
                  <strong>{Math.round(dia.maxima)}°</strong> / {Math.round(dia.minima)}°
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="clima-ciudades__pronostico-vacio">
            {resultado?.error ? "Pronóstico no disponible." : `Cargando pronóstico de ${ciudad.nombre}…`}
          </p>
        )}
      </section>
    </div>
  );
}
