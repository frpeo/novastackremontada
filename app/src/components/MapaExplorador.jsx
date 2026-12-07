import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const ubicacionInicial = {
  display_name: "Temuco, Provincia de Cautín, Región de La Araucanía, Chile",
  lat: -38.7358908,
  lon: -72.590538,
};

const URL_INTERMEDIARIO =
  import.meta.env.VITE_NOMINATIM_PROXY_URL ||
  (import.meta.env.DEV ? "http://localhost:3002/buscar-ubicacion" : "");

export default function MapaExplorador({ onLocationSelected }) {
  const contenedorMapa = useRef(null);
  const mapaRef = useRef(null);
  const marcadorRef = useRef(null);
  const envioEnCurso = useRef(false);
  const [consulta, setConsulta] = useState("");
  const [solicitud, setSolicitud] = useState(null);
  const [ubicacion, setUbicacion] = useState(null);
  const [estado, setEstado] = useState(
    "Busca un lugar público de Chile para ubicarlo en el mapa.",
  );
  const [buscando, setBuscando] = useState(false);

  useEffect(() => {
    if (!contenedorMapa.current) return undefined;

    const mapa = L.map(contenedorMapa.current).setView(
      [ubicacionInicial.lat, ubicacionInicial.lon],
      12,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    }).addTo(mapa);
    mapaRef.current = mapa;

    return () => {
      mapa.remove();
      mapaRef.current = null;
      marcadorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const mapa = mapaRef.current;
    if (!mapa) return;

    if (!ubicacion) {
      if (marcadorRef.current) {
        mapa.removeLayer(marcadorRef.current);
        marcadorRef.current = null;
      }
      return;
    }

    const posicion = [ubicacion.lat, ubicacion.lon];
    mapa.setView(posicion, 15);
    if (!marcadorRef.current) {
      marcadorRef.current = L.marker(posicion, {
        title: ubicacion.display_name,
        icon: L.divIcon({
          className: "mapa-ruta__marcador",
          html: "",
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        }),
      }).addTo(mapa);
    } else {
      marcadorRef.current.setLatLng(posicion);
    }
    marcadorRef.current
      .bindPopup(document.createTextNode(ubicacion.display_name))
      .openPopup();
  }, [ubicacion]);

  useEffect(() => {
    if (!solicitud) return undefined;

    const controlador = new AbortController();
    let vencio = false;
    const temporizador = window.setTimeout(() => {
      vencio = true;
      controlador.abort();
    }, 15000);

    async function buscar() {
      setBuscando(true);
      setEstado("Buscando ubicación…");
      try {
        if (!URL_INTERMEDIARIO) {
          throw new Error("El intermediario de ubicaciones no está configurado.");
        }

        const respuesta = await fetch(URL_INTERMEDIARIO, {
          method: "POST",
          body: new URLSearchParams({ q: solicitud.consulta }),
          signal: controlador.signal,
        });
        if (respuesta.status === 429) {
          throw new Error("Hay muchas búsquedas en curso. Espera un momento y vuelve a intentar.");
        }
        if (!respuesta.ok) {
          throw new Error(`El servicio de ubicaciones respondió ${respuesta.status}.`);
        }

        const resultado = await respuesta.json();
        if (resultado === null) {
          setUbicacion(null);
          onLocationSelected?.(null);
          setEstado("No encontramos coincidencias. Prueba con otro lugar.");
          return;
        }

        const lat = Number(resultado.lat);
        const lon = Number(resultado.lon);
        if (
          typeof resultado.display_name !== "string" ||
          !resultado.display_name.trim() ||
          !Number.isFinite(lat) ||
          !Number.isFinite(lon) ||
          Math.abs(lat) > 90 ||
          Math.abs(lon) > 180
        ) {
          throw new Error("El servicio devolvió datos de ubicación inválidos.");
        }

        const encontrada = {
          display_name: resultado.display_name,
          lat,
          lon,
        };
        setUbicacion(encontrada);
        onLocationSelected?.(encontrada);
        setEstado("Ubicación encontrada.");
      } catch (error) {
        if (error.name === "AbortError") {
          if (vencio) setEstado("La búsqueda tardó demasiado. Intenta de nuevo.");
          return;
        }
        console.error(error);
        setEstado(error.message || "No se pudo buscar la ubicación.");
      } finally {
        window.clearTimeout(temporizador);
        envioEnCurso.current = false;
        setBuscando(false);
      }
    }

    buscar();
    return () => {
      window.clearTimeout(temporizador);
      controlador.abort();
    };
  }, [solicitud, onLocationSelected]);

  function enviar(evento) {
    evento.preventDefault();
    if (envioEnCurso.current) return;

    const consultaLimpia = consulta.trim();
    if (!consultaLimpia) {
      setEstado("Escribe un lugar antes de buscar.");
      return;
    }
    if (consultaLimpia.length > 200) {
      setEstado("La búsqueda no puede superar los 200 caracteres.");
      return;
    }

    envioEnCurso.current = true;
    setSolicitud({ consulta: consultaLimpia });
  }

  const enlaceMapa = ubicacion
    ? `https://www.openstreetmap.org/?mlat=${ubicacion.lat}&mlon=${ubicacion.lon}#map=15/${ubicacion.lat}/${ubicacion.lon}`
    : null;

  return (
    <section className="mapa-explorador" aria-labelledby="titulo-mapa-explorador">
      <h2 id="titulo-mapa-explorador">Explora lugares en el mapa</h2>
      <form className="buscador-ubicacion" onSubmit={enviar}>
        <label htmlFor="consulta-ubicacion">Lugar o dirección pública en Chile</label>
        <div>
          <input
            id="consulta-ubicacion"
            type="search"
            maxLength={200}
            value={consulta}
            onChange={(evento) => setConsulta(evento.target.value)}
            placeholder="Ej.: Cerro Ñielol, Temuco"
            autoComplete="off"
          />
          <button type="submit" className="boton" disabled={buscando}>
            {buscando ? "Buscando…" : "Buscar ubicación"}
          </button>
        </div>
      </form>
      <p className="mapa-explorador__estado" role="status" aria-live="polite">
        {estado}
      </p>
      <p className="mapa-explorador__privacidad">
        Busca lugares y direcciones públicas; no envíes domicilios particulares ni datos personales.
      </p>
      {ubicacion && (
        <p className="mapa-explorador__resultado">
          <strong>{ubicacion.display_name}</strong>
          <br />
          Coordenadas: {ubicacion.lat}, {ubicacion.lon}
          {" · "}
          <a href={enlaceMapa} target="_blank" rel="noreferrer">
            Abrir en OpenStreetMap
          </a>
        </p>
      )}
      <div
        className="mapa-explorador__canvas"
        ref={contenedorMapa}
        role="group"
        aria-label="Mapa interactivo de La Araucanía"
      />
      <p className="mapa-explorador__atribucion">
        Búsqueda mediante Nominatim. Mapa y datos ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          colaboradores de OpenStreetMap
        </a>
        , disponibles bajo ODbL.
      </p>
    </section>
  );
}
