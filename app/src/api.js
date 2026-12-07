import datosIniciales from "../db.json";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const usarDatosLocales = import.meta.env.PROD && !import.meta.env.VITE_API_URL;
const CLAVE_RESENAS = "ecoruta-resenas";
const CLAVE_SUGERENCIAS = "ecoruta-sugerencias";

export const resenasLocales = usarDatosLocales;
export const sugerenciasLocales = usarDatosLocales;

async function solicitar(path, opciones) {
  const respuesta = await fetch(`${API_URL}${path}`, opciones);
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

function leerResenasLocales() {
  const guardadas = window.localStorage.getItem(CLAVE_RESENAS);
  if (guardadas === null) return datosIniciales.resenas;

  const resenas = JSON.parse(guardadas);
  if (!Array.isArray(resenas)) throw new Error("Las reseñas guardadas no tienen un formato válido.");
  return resenas;
}

function guardarResenasLocales(resenas) {
  window.localStorage.setItem(CLAVE_RESENAS, JSON.stringify(resenas));
}

function leerSugerenciasLocales() {
  const guardadas = window.localStorage.getItem(CLAVE_SUGERENCIAS);
  if (guardadas === null) return datosIniciales.sugerencias;

  const sugerencias = JSON.parse(guardadas);
  if (!Array.isArray(sugerencias)) {
    throw new Error("Las sugerencias guardadas no tienen un formato válido.");
  }
  return sugerencias;
}

function guardarSugerenciasLocales(sugerencias) {
  window.localStorage.setItem(CLAVE_SUGERENCIAS, JSON.stringify(sugerencias));
}

export function obtenerRutas() {
  return usarDatosLocales ? Promise.resolve(datosIniciales.rutas) : solicitar("/rutas");
}

export async function obtenerRuta(id) {
  if (usarDatosLocales) {
    return datosIniciales.rutas.find((ruta) => ruta.id === Number(id)) ?? null;
  }

  const respuesta = await fetch(`${API_URL}/rutas/${id}`);
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
  return respuesta.json();
}

export function obtenerEmprendimientos() {
  return usarDatosLocales
    ? Promise.resolve(datosIniciales.emprendimientos)
    : solicitar("/emprendimientos");
}

export function obtenerResenas(rutaId) {
  return usarDatosLocales
    ? Promise.resolve(leerResenasLocales().filter((resena) => resena.rutaId === Number(rutaId)))
    : solicitar(`/resenas?rutaId=${encodeURIComponent(rutaId)}`);
}

export async function obtenerSugerencias({ rutaId, tipo } = {}) {
  const parametros = new URLSearchParams();
  if (rutaId !== undefined) parametros.set("rutaId", String(rutaId));
  if (tipo) parametros.set("tipo", tipo);

  if (usarDatosLocales) {
    const sugerencias = leerSugerenciasLocales();
    return sugerencias.filter((sugerencia) => {
      const coincideRuta =
        rutaId === undefined || sugerencia.rutaId === Number(rutaId);
      const coincideTipo = !tipo || sugerencia.tipo === tipo;
      return coincideRuta && coincideTipo;
    });
  }

  const query = parametros.size > 0 ? `?${parametros}` : "";
  return solicitar(`/sugerencias${query}`);
}

export async function crearResena(datos) {
  if (!usarDatosLocales) {
    const respuesta = await fetch(`${API_URL}/resenas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    if (respuesta.status !== 201) throw new Error(`La API respondió ${respuesta.status}`);
    return respuesta.json();
  }

  const resenas = leerResenasLocales();
  const nueva = {
    ...datos,
    id: Math.max(0, ...resenas.map((resena) => Number(resena.id) || 0)) + 1,
  };
  guardarResenasLocales([...resenas, nueva]);
  return nueva;
}

export async function crearSugerencia(datos) {
  if (!usarDatosLocales) {
    const respuesta = await fetch(`${API_URL}/sugerencias`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
    if (respuesta.status !== 201) {
      throw new Error(`La API respondió ${respuesta.status}`);
    }
    return respuesta.json();
  }

  const sugerencias = leerSugerenciasLocales();
  const nueva = {
    ...datos,
    id: Math.max(0, ...sugerencias.map((sugerencia) => Number(sugerencia.id) || 0)) + 1,
  };
  guardarSugerenciasLocales([...sugerencias, nueva]);
  return nueva;
}

export async function borrarResena(id) {
  if (!usarDatosLocales) {
    const respuesta = await fetch(`${API_URL}/resenas/${id}`, { method: "DELETE" });
    if (!respuesta.ok) throw new Error(`La API respondió ${respuesta.status}`);
    return;
  }

  const resenas = leerResenasLocales();
  const restantes = resenas.filter((resena) => resena.id !== id);
  if (restantes.length === resenas.length) throw new Error("La reseña ya no existe.");
  guardarResenasLocales(restantes);
}
