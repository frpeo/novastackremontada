import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

const catalogo = [
  ["Pucón", "Destino", "Conoce sus lagos, volcanes y paisajes naturales.", "destinos volcan lago", "../pages/explorar.html#destinos"],
  ["Villarrica", "Destino", "Descubre sus playas, cultura y atractivos turísticos.", "destinos lago", "../pages/explorar.html#destinos"],
  ["Parque Nacional Conguillío", "Destino", "Bosques y paisajes volcánicos.", "destinos naturaleza araucarias", "../pages/explorar.html#destinos"],
  ["Cerro Ñielol", "Lugar de interés", "Consulta su ficha en Temuco.", "lugares cerro naturaleza", "../pages/lugares.html"],
  ["Museo Regional de la Araucanía", "Lugar de interés", "Patrimonio cultural e historia regional.", "lugares museo cultura", "../pages/lugares.html"],
  ["Pabellón Araucanía", "Lugar de interés", "Espacio cultural y arquitectónico.", "lugares arquitectura cultura", "../pages/lugares.html"],
  ["Festival MOGEKONMEN", "Evento", "Gastronomía mapuche en Curarrehue.", "eventos festival comida gastronomia", "../pages/eventos.html#evento-mogekonmen"],
  ["EXPOSOFO 2026", "Evento", "Feria agrícola y ganadera en Temuco.", "eventos exposofo feria", "../pages/eventos.html#evento-exposofo"],
  ["Trekking Guiado", "Evento", "Fecha e información oficial por confirmar.", "eventos trekking senderismo", "../pages/eventos.html#evento-trekking"],
  ["Rutas de La Araucanía", "Rutas", "Revisa las rutas disponibles en la aplicación.", "rutas senderismo ciclismo", "/rutas"],
  ["Alojamiento", "Servicios", "Opciones de alojamiento turístico.", "servicios hospedaje hotel", "../pages/servicios.html#alojamiento"],
  ["Transporte", "Servicios", "Alternativas de transporte para tu viaje.", "servicios traslados viaje", "../pages/servicios.html#transporte"],
  ["Dónde comer", "Servicios", "Restaurantes y cafeterías de Temuco.", "gastronomia restaurantes cafeterias comida", "../pages/gastronomia.html"],
  ["Emprendimientos locales", "Aplicación", "Conoce iniciativas de la región.", "emprendimientos negocios", "/emprendimientos"],
  ["Guías de viaje", "Guías", "Información de guías y zonas de recorrido.", "guias turismo recorridos", "../pages/guias.html"],
  ["Clima", "Clima", "Consulta las condiciones de La Araucanía.", "clima pronostico tiempo temperatura", "../pages/clima.html"],
  ["Mapa de La Araucanía", "Mapa", "Busca lugares públicos y ubícalos.", "mapa ubicacion destinos", "/mapa"],
].map(([titulo, categoria, descripcion, etiquetas, href]) => ({
  titulo,
  categoria,
  descripcion,
  etiquetas,
  href,
  interno: href.startsWith("/"),
}));

const normalizar = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");

function buscar(consulta) {
  const query = normalizar(consulta);
  if (!query) return [];
  const palabras = query.split(" ");

  return catalogo
    .map((item) => {
      const titulo = normalizar(item.titulo);
      const texto = normalizar(`${item.titulo} ${item.categoria} ${item.etiquetas}`);
      const puntos = palabras.every((palabra) => texto.includes(palabra))
        ? titulo === query ? 100 : titulo.includes(query) ? 50 : 10
        : 0;
      return { item, puntos };
    })
    .filter(({ puntos }) => puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .map(({ item }) => item)
    .slice(0, 8);
}

export default function Buscador({ placeholder }) {
  const [consulta, setConsulta] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(-1);
  const contenedor = useRef(null);
  const navigate = useNavigate();
  const resultados = buscar(consulta);

  useEffect(() => {
    function cerrarAlHacerClicAfuera(evento) {
      if (!contenedor.current?.contains(evento.target)) setAbierto(false);
    }
    document.addEventListener("pointerdown", cerrarAlHacerClicAfuera);
    return () => document.removeEventListener("pointerdown", cerrarAlHacerClicAfuera);
  }, []);

  function seleccionar(item) {
    setAbierto(false);
    if (item.interno) navigate(item.href);
    else window.location.assign(item.href);
  }

  function manejarTeclas(evento) {
    if (evento.key === "Escape") {
      setAbierto(false);
      setActivo(-1);
    } else if (evento.key === "ArrowDown" && resultados.length) {
      evento.preventDefault();
      setAbierto(true);
      setActivo((indice) => Math.min(indice + 1, resultados.length - 1));
    } else if (evento.key === "ArrowUp" && resultados.length) {
      evento.preventDefault();
      setActivo((indice) => Math.max(indice - 1, 0));
    } else if (evento.key === "Enter" && abierto && activo >= 0) {
      evento.preventDefault();
      seleccionar(resultados[activo]);
    }
  }

  return (
    <div className="buscador-contenedor" ref={contenedor}>
      <form
        role="search"
        id="buscador-ecoruta"
        onSubmit={(evento) => {
          evento.preventDefault();
          setAbierto(true);
          setActivo(resultados.length ? 0 : -1);
        }}
      >
        <label htmlFor="destino">¿Dónde quieres ir?</label>
        <input
          type="search"
          id="destino"
          name="destino"
          placeholder={placeholder}
          value={consulta}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={abierto}
          aria-controls="buscador-resultados"
          aria-activedescendant={activo >= 0 ? `buscador-opcion-${activo}` : undefined}
          onChange={(evento) => {
            setConsulta(evento.target.value);
            setActivo(-1);
            setAbierto(Boolean(evento.target.value.trim()));
          }}
          onKeyDown={manejarTeclas}
          autoComplete="off"
        />
        <button type="submit">Buscar</button>
      </form>
      {abierto && (
        <div id="buscador-resultados" className="buscador-resultados">
          <p role="status" aria-live="polite">
            {resultados.length
              ? `${resultados.length} resultados. Usa las flechas y Enter para seleccionar.`
              : "No encontramos resultados. Prueba otro destino, evento o servicio."}
          </p>
          {resultados.length > 0 && (
            <ul role="listbox" aria-label="Resultados de búsqueda">
              {resultados.map((item, indice) => (
                <li key={item.titulo} role="none">
                  {item.interno ? (
                    <Link
                      id={`buscador-opcion-${indice}`}
                      role="option"
                      aria-selected={indice === activo}
                      to={item.href}
                      onClick={() => setAbierto(false)}
                    >
                      <strong>{item.titulo}</strong>
                      <small>{item.categoria} · {item.descripcion}</small>
                    </Link>
                  ) : (
                    <a
                      id={`buscador-opcion-${indice}`}
                      role="option"
                      aria-selected={indice === activo}
                      href={item.href}
                      onClick={(evento) => {
                        evento.preventDefault();
                        seleccionar(item);
                      }}
                    >
                      <strong>{item.titulo}</strong>
                      <small>{item.categoria} · {item.descripcion}</small>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
