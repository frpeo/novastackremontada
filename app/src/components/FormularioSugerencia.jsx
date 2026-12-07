import { useState } from "react";
import { crearSugerencia, sugerenciasLocales } from "../api.js";

export default function FormularioSugerencia({
  tipo,
  rutaId = null,
  sectorInicial = "",
  sectorExterno,
  onSectorChange,
  ubicacion = null,
  onCreada,
}) {
  const [autor, setAutor] = useState("");
  const [nombreRuta, setNombreRuta] = useState("");
  const [sectorLocal, setSectorLocal] = useState(sectorInicial);
  const sector = sectorExterno ?? sectorLocal;
  const [descripcion, setDescripcion] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    const autorLimpio = autor.trim();
    const descripcionLimpia = descripcion.trim();
    const nombreLimpio = nombreRuta.trim();
    const sectorLimpio = sector.trim();

    if (
      !autorLimpio ||
      !descripcionLimpia ||
      (tipo === "nueva_ruta" && (!nombreLimpio || !sectorLimpio))
    ) {
      setMensaje(
        tipo === "nueva_ruta"
          ? "Completa tu nombre, el nombre de la ruta, el sector y su descripción."
          : "Escribe tu nombre y el cambio concreto que propones.",
      );
      return;
    }

    const descripcionFinal =
      tipo === "nueva_ruta"
        ? [
            `Nombre: ${nombreLimpio}`,
            `Sector: ${sectorLimpio}`,
            ubicacion
              ? `Coordenadas: ${ubicacion.lat}, ${ubicacion.lon}`
              : "",
            `Descripción: ${descripcionLimpia}`,
          ]
            .filter(Boolean)
            .join("\n")
        : descripcionLimpia;

    if (descripcionFinal.length > 500) {
      setMensaje("La propuesta no puede superar los 500 caracteres.");
      return;
    }

    setEnviando(true);
    try {
      const nueva = await crearSugerencia({
        rutaId: tipo === "nueva_ruta" ? null : rutaId,
        autor: autorLimpio,
        tipo,
        descripcion: descripcionFinal,
      });
      onCreada(nueva);
      setAutor("");
      setNombreRuta("");
      setDescripcion("");
      setMensaje("¡Gracias! Tu sugerencia quedó publicada.");
    } catch (error) {
      console.error(error);
      setMensaje("No se pudo publicar la sugerencia. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario formulario-sugerencia" onSubmit={enviar} noValidate>
      <h4>{tipo === "nueva_ruta" ? "Propón una nueva ruta" : "Sugiere una mejora"}</h4>
      {sugerenciasLocales && (
        <p className="mensaje">
          Las sugerencias se guardan en este navegador y no se comparten con otras personas.
        </p>
      )}
      <label htmlFor={`autor-sugerencia-${tipo}-${rutaId ?? "nueva"}`}>Tu nombre</label>
      <input
        id={`autor-sugerencia-${tipo}-${rutaId ?? "nueva"}`}
        type="text"
        maxLength={100}
        value={autor}
        onChange={(evento) => setAutor(evento.target.value)}
      />
      {tipo === "nueva_ruta" && (
        <>
          <label htmlFor="nombre-ruta-propuesta">Nombre de la ruta</label>
          <input
            id="nombre-ruta-propuesta"
            type="text"
            maxLength={120}
            value={nombreRuta}
            onChange={(evento) => setNombreRuta(evento.target.value)}
          />
          <label htmlFor="sector-ruta-propuesta">Sector o ubicación</label>
          <input
            id="sector-ruta-propuesta"
            type="text"
            maxLength={200}
            value={sector}
            onChange={(evento) => {
              if (onSectorChange) onSectorChange(evento.target.value);
              else setSectorLocal(evento.target.value);
            }}
          />
        </>
      )}
      <label htmlFor={`descripcion-sugerencia-${tipo}-${rutaId ?? "nueva"}`}>
        {tipo === "nueva_ruta" ? "Descripción del recorrido" : "Cambio propuesto"}
      </label>
      <textarea
        id={`descripcion-sugerencia-${tipo}-${rutaId ?? "nueva"}`}
        rows="4"
        maxLength={tipo === "nueva_ruta" ? 350 : 500}
        value={descripcion}
        onChange={(evento) => setDescripcion(evento.target.value)}
      />
      {tipo === "nueva_ruta" && (
        <p className="mensaje">
          La propuesta final incluye nombre, sector, descripción y, si usaste el buscador,
          coordenadas. El límite total es 500 caracteres.
        </p>
      )}
      <button type="submit" className="boton" disabled={enviando}>
        {enviando ? "Publicando…" : "Publicar sugerencia"}
      </button>
      <p className="mensaje" role="status">{mensaje}</p>
    </form>
  );
}
