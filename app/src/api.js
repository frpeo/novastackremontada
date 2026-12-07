export const EN_PUBLICACION = import.meta.env.PROD;
export const API_URL = EN_PUBLICACION
  ? "https://api-propia.invalid"
  : "http://localhost:3001";

async function solicitar(path, opciones) {
  const respuesta = await fetch(`${API_URL}${path}`, opciones);
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

export function obtenerRutas() {
  return solicitar("/rutas");
}

export async function obtenerRuta(id) {
  const respuesta = await fetch(`${API_URL}/rutas/${id}`);
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

export function obtenerEmprendimientos() {
  return solicitar("/emprendimientos");
}

export function obtenerResenas(rutaId) {
  return solicitar(`/resenas?rutaId=${encodeURIComponent(rutaId)}`);
}

export async function crearResena(datos) {
  const respuesta = await fetch(`${API_URL}/resenas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  if (respuesta.status !== 201) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

export async function borrarResena(id) {
  const respuesta = await fetch(`${API_URL}/resenas/${id}`, { method: "DELETE" });
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
}
