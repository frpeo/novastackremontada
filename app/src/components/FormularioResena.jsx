import { useState } from "react";
import { crearResena, resenasLocales } from "../api.js";

export default function FormularioResena({ rutaId, onCreada }) {
  const [autor, setAutor] = useState("");
  const [nota, setNota] = useState("5");
  const [comentario, setComentario] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    if (autor.trim() === "" || comentario.trim().length < 10) {
      setMensaje("Escribe tu nombre y un comentario de al menos 10 caracteres.");
      return;
    }

    setEnviando(true);
    try {
      const nueva = await crearResena({
        rutaId,
        autor: autor.trim(),
        nota: Number(nota),
        comentario: comentario.trim(),
      });
      onCreada(nueva);
      setAutor("");
      setNota("5");
      setComentario("");
      setMensaje("¡Gracias! Tu reseña quedó publicada.");
    } catch {
      setMensaje("No se pudo publicar la reseña.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h4>Deja tu reseña</h4>
      {resenasLocales && (
        <p className="mensaje">
          Las reseñas se guardan en este navegador y no se comparten con otras personas.
        </p>
      )}
      <label htmlFor="autor">Tu nombre</label>
      <input
        id="autor"
        type="text"
        value={autor}
        onChange={(evento) => setAutor(evento.target.value)}
      />
      <label htmlFor="nota">Nota</label>
      <select
        id="nota"
        value={nota}
        onChange={(evento) => setNota(evento.target.value)}
      >
        <option value="5">5 · Excelente</option>
        <option value="4">4 · Muy buena</option>
        <option value="3">3 · Buena</option>
        <option value="2">2 · Regular</option>
        <option value="1">1 · Mala</option>
      </select>
      <label htmlFor="comentario">Comentario</label>
      <textarea
        id="comentario"
        rows="3"
        value={comentario}
        onChange={(evento) => setComentario(evento.target.value)}
      />
      <button type="submit" className="boton" disabled={enviando}>
        {enviando ? "Publicando…" : "Publicar reseña"}
      </button>
      <p className="mensaje" role="status">{mensaje}</p>
    </form>
  );
}
