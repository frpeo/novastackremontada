import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapaRuta({ nombre, latitud, longitud }) {
  const contenedorMapa = useRef(null);

  useEffect(() => {
    if (!contenedorMapa.current) return undefined;

    const mapa = L.map(contenedorMapa.current).setView([latitud, longitud], 15);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    }).addTo(mapa);
    L.marker([latitud, longitud], {
      title: nombre,
      alt: `Ubicación de ${nombre}`,
      icon: L.divIcon({
        className: "mapa-ruta__marcador",
        html: "",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    })
      .addTo(mapa)
      .bindPopup(nombre);

    return () => mapa.remove();
  }, [latitud, longitud, nombre]);

  const enlaceMapa = new URL("https://www.openstreetmap.org/");
  enlaceMapa.searchParams.set("mlat", String(latitud));
  enlaceMapa.searchParams.set("mlon", String(longitud));
  enlaceMapa.hash = `map=15/${latitud}/${longitud}`;
  const vistaCalle = `https://kartaview.org/map/@${latitud},${longitud},16z`;

  return (
    <section className="mapa-ruta" aria-labelledby="titulo-mapa-ruta">
      <h3 id="titulo-mapa-ruta">Mapa de la ruta</h3>
      <div
        className="mapa-ruta__canvas"
        ref={contenedorMapa}
        role="group"
        aria-label={`Mapa interactivo de ${nombre}`}
      />
      <p>
        <a href={enlaceMapa.href} target="_blank" rel="noreferrer">
          Abrir mapa en OpenStreetMap
        </a>
        {" · "}
        <a href={vistaCalle} target="_blank" rel="noreferrer">
          Explorar imágenes a nivel de calle en KartaView (OpenStreetView)
        </a>
      </p>
    </section>
  );
}
