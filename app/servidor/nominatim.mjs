import { createServer } from "node:http";

const port = Number(process.env.PORT || 3002);
const allowedOriginUrl = new URL(
  process.env.ECORUTA_ORIGEN || "http://localhost:5173",
);
const providerUrl = new URL(
  process.env.NOMINATIM_SEARCH_URL ||
    "https://nominatim.openstreetmap.org/search",
);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT debe ser un puerto válido.");
}
if (
  allowedOriginUrl.pathname !== "/" ||
  allowedOriginUrl.search ||
  allowedOriginUrl.hash
) {
  throw new Error("ECORUTA_ORIGEN debe contener solo el origen permitido.");
}
if (
  providerUrl.protocol !== "https:" ||
  providerUrl.username ||
  providerUrl.password
) {
  throw new Error("NOMINATIM_SEARCH_URL debe ser una URL HTTPS segura.");
}

const allowedOrigin = allowedOriginUrl.origin;
const cache = new Map();
const cacheTtlMs = 24 * 60 * 60 * 1000;
const cacheLimit = 500;
let lastProviderRequestAt = 0;
let providerBlockedUntil = 0;

function responder(respuesta, estado, cuerpo, origen) {
  const cabeceras = {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    Vary: "Origin",
  };
  if (origen) {
    cabeceras["Access-Control-Allow-Origin"] = origen;
  }
  respuesta.writeHead(estado, cabeceras);
  respuesta.end(JSON.stringify(cuerpo));
}

function errorHttp(estado, mensaje) {
  const error = new Error(mensaje);
  error.estadoHttp = estado;
  return error;
}

async function leerFormulario(solicitud) {
  const partes = [];
  let bytes = 0;
  for await (const parte of solicitud) {
    bytes += parte.length;
    if (bytes > 2048) throw errorHttp(413, "La búsqueda supera el tamaño permitido.");
    partes.push(parte);
  }
  return new URLSearchParams(Buffer.concat(partes).toString("utf8"));
}

function leerCache(clave, ahora) {
  const entrada = cache.get(clave);
  if (!entrada) return { encontrado: false };
  if (entrada.expira <= ahora) {
    cache.delete(clave);
    return { encontrado: false };
  }
  return { encontrado: true, valor: entrada.valor };
}

function guardarCache(clave, valor, ahora) {
  if (cache.size >= cacheLimit) {
    const masAntigua = cache.keys().next().value;
    if (masAntigua !== undefined) cache.delete(masAntigua);
  }
  cache.set(clave, { valor, expira: ahora + cacheTtlMs });
}

async function buscarUbicacion(consulta) {
  const ahora = Date.now();
  const cacheado = leerCache(consulta.toLocaleLowerCase("es"), ahora);
  if (cacheado.encontrado) return cacheado.valor;

  if (ahora < providerBlockedUntil) {
    throw errorHttp(429, "El proveedor limitó temporalmente las búsquedas.");
  }
  if (ahora - lastProviderRequestAt < 1000) {
    throw errorHttp(429, "Espera un segundo antes de realizar otra búsqueda.");
  }

  lastProviderRequestAt = ahora;
  const url = new URL(providerUrl);
  url.search = new URLSearchParams({
    q: consulta,
    format: "json",
    limit: "1",
    countrycodes: "cl",
    "accept-language": "es",
  });

  let respuestaProveedor;
  try {
    respuestaProveedor = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent":
          "EcoRutaTemuco/1.0 (+https://frpeo.github.io/novastackremontada/)",
      },
      signal: AbortSignal.timeout(12000),
    });
  } catch (error) {
    console.error("No se pudo consultar Nominatim.", error);
    throw errorHttp(502, "No se pudo consultar el servicio de ubicaciones.");
  }

  if (respuestaProveedor.status === 429) {
    providerBlockedUntil = Date.now() + 60_000;
    throw errorHttp(429, "El proveedor limitó temporalmente las búsquedas.");
  }
  if (!respuestaProveedor.ok) {
    console.error("Nominatim respondió con HTTP", respuestaProveedor.status);
    throw errorHttp(502, "El servicio de ubicaciones no está disponible.");
  }

  let resultados;
  try {
    resultados = await respuestaProveedor.json();
  } catch (error) {
    console.error("Nominatim devolvió JSON inválido.", error);
    throw errorHttp(502, "El servicio de ubicaciones devolvió una respuesta inválida.");
  }

  if (!Array.isArray(resultados)) {
    throw errorHttp(502, "El servicio de ubicaciones devolvió una respuesta inválida.");
  }
  const primero = resultados[0] || null;
  let ubicacion = null;
  if (primero) {
    const latitud = Number(primero.lat);
    const longitud = Number(primero.lon);
    if (
      typeof primero.display_name !== "string" ||
      !primero.display_name.trim() ||
      !Number.isFinite(latitud) ||
      !Number.isFinite(longitud) ||
      Math.abs(latitud) > 90 ||
      Math.abs(longitud) > 180
    ) {
      throw errorHttp(502, "El servicio de ubicaciones devolvió datos inválidos.");
    }
    ubicacion = {
      display_name: primero.display_name,
      lat: latitud,
      lon: longitud,
    };
  }

  guardarCache(consulta.toLocaleLowerCase("es"), ubicacion, Date.now());
  return ubicacion;
}

const servidor = createServer(async (solicitud, respuesta) => {
  const origen = solicitud.headers.origin;
  if (origen && origen !== allowedOrigin) {
    responder(respuesta, 403, { error: "Origen no autorizado." });
    return;
  }

  if (solicitud.method === "OPTIONS") {
    respuesta.writeHead(204, {
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Origin": origen || allowedOrigin,
      Vary: "Origin",
    });
    respuesta.end();
    return;
  }

  const ruta = new URL(solicitud.url, "http://localhost").pathname;
  if (ruta === "/salud" && solicitud.method === "GET") {
    responder(respuesta, 200, { estado: "ok" }, origen);
    return;
  }
  if (ruta !== "/buscar-ubicacion") {
    responder(respuesta, 404, { error: "Ruta no encontrada." }, origen);
    return;
  }
  if (solicitud.method !== "POST") {
    respuesta.setHeader("Allow", "POST, OPTIONS");
    responder(respuesta, 405, { error: "Método no permitido." }, origen);
    return;
  }
  if (
    solicitud.headers["content-type"]?.split(";")[0].trim() !==
    "application/x-www-form-urlencoded"
  ) {
    responder(respuesta, 415, { error: "Se requiere un formulario URL-encoded." }, origen);
    return;
  }

  try {
    const formulario = await leerFormulario(solicitud);
    const consulta = formulario.get("q")?.trim() || "";
    if (!consulta || consulta.length > 200) {
      throw errorHttp(400, "Escribe un lugar de hasta 200 caracteres.");
    }
    const ubicacion = await buscarUbicacion(consulta);
    responder(respuesta, 200, ubicacion, origen);
  } catch (error) {
    const estado = Number.isInteger(error.estadoHttp) ? error.estadoHttp : 500;
    if (estado === 500) console.error("Error inesperado en el intermediario.", error);
    if (estado === 429) {
      respuesta.setHeader(
        "Retry-After",
        String(Math.max(1, Math.ceil((providerBlockedUntil - Date.now()) / 1000))),
      );
    }
    responder(
      respuesta,
      estado,
      {
        error:
          estado === 500
            ? "Error interno del intermediario."
            : error.message,
      },
      origen,
    );
  }
});

servidor.listen(port, "0.0.0.0", () => {
  console.log(`Intermediario Nominatim disponible en el puerto ${port}.`);
});
