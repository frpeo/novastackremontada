const CIUDADES_INDEX = {
    temuco: { nombre: "Temuco", latitud: -38.7359, longitud: -72.5904 },
    pucon: { nombre: "Pucón", latitud: -39.2822, longitud: -71.9543 },
    villarrica: { nombre: "Villarrica", latitud: -39.2857, longitud: -72.2279 },
    cunco: { nombre: "Cunco", latitud: -38.9279, longitud: -72.0270 },
    curacautin: { nombre: "Curacautín", latitud: -38.4333, longitud: -71.8833 },
    angol: { nombre: "Angol", latitud: -37.8000, longitud: -72.7167 },
    lonquimay: { nombre: "Lonquimay", latitud: -38.4333, longitud: -71.2333 },
    melipeuco: { nombre: "Melipeuco", latitud: -38.8500, longitud: -71.7000 },
    carahue: { nombre: "Carahue", latitud: -38.7000, longitud: -73.1667 },
};

function redondearClima(valor) {
    return Number.isFinite(valor) ? Math.round(valor) : null;
}

function describirCieloIndex(codigo) {
    if (codigo === 0) return "Despejado";
    if (codigo <= 3) return "Parcialmente nublado";
    if (codigo === 45 || codigo === 48) return "Niebla";
    if (codigo <= 57) return "Llovizna";
    if (codigo <= 67) return "Lluvia";
    if (codigo <= 77) return "Nieve";
    if (codigo <= 82) return "Chubascos";
    if (codigo >= 95) return "Tormenta";
    return "Condición desconocida";
}

async function cargarClimaIndex(ciudadId) {
    const ciudad = CIUDADES_INDEX[ciudadId];
    if (!ciudad) return;

    const estado = document.querySelector("#clima-estado");
    const temperatura = document.querySelector("#clima-temperatura");
    const humedad = document.querySelector("#clima-humedad");
    const viento = document.querySelector("#clima-viento");
    const sensacion = document.querySelector("#clima-sensacion");
    const pronostico = document.querySelector("#pronostico-index");

    estado.textContent = `Cargando clima de ${ciudad.nombre}…`;
    temperatura.innerHTML = "<strong>Cargando °C</strong>";

    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.search = new URLSearchParams({
        latitude: String(ciudad.latitud),
        longitude: String(ciudad.longitud),
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code",
        daily: "weather_code,temperature_2m_max,temperature_2m_min",
        timezone: "America/Santiago",
        forecast_days: "3",
    });

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error(`Open-Meteo respondió ${respuesta.status}.`);
        }

        const datos = await respuesta.json();
        const actual = datos.current;
        const diario = datos.daily;
        if (
            !actual ||
            !diario ||
            !Array.isArray(diario.temperature_2m_min) ||
            !Array.isArray(diario.temperature_2m_max) ||
            !Array.isArray(diario.weather_code)
        ) {
            throw new Error("Open-Meteo devolvió datos incompletos.");
        }

        const valores = [
            actual.temperature_2m,
            actual.relative_humidity_2m,
            actual.apparent_temperature,
            actual.wind_speed_10m,
            actual.weather_code,
        ];
        if (!valores.every(Number.isFinite)) {
            throw new Error("Open-Meteo devolvió valores inválidos.");
        }

        const temperaturaActual = redondearClima(actual.temperature_2m);
        temperatura.innerHTML = `<strong>${temperaturaActual} °C</strong>`;
        estado.textContent =
            `${ciudad.nombre}: ${describirCieloIndex(actual.weather_code)}. Datos de Open-Meteo.`;
        humedad.textContent = `Humedad: ${redondearClima(actual.relative_humidity_2m)} %`;
        viento.textContent = `Viento: ${redondearClima(actual.wind_speed_10m)} km/h`;
        sensacion.textContent =
            `Sensación térmica: ${redondearClima(actual.apparent_temperature)} °C`;

        const nombres = ["Hoy", "Mañana", "Pasado mañana"];
        pronostico.innerHTML = nombres.map((nombre, indice) => {
            const minima = redondearClima(diario.temperature_2m_min[indice]);
            const maxima = redondearClima(diario.temperature_2m_max[indice]);
            if (minima === null || maxima === null) {
                throw new Error("Open-Meteo devolvió el pronóstico incompleto.");
            }
            return `<li>${nombre}: mínima ${minima} °C, máxima ${maxima} °C</li>`;
        }).join("");
    } catch (error) {
        console.error(error);
        estado.textContent = "No se pudo cargar el clima. Intenta más tarde.";
        temperatura.innerHTML = "<strong>-- °C</strong>";
    }
}

const selectorIndex = document.querySelector("#ciudad");
if (selectorIndex) {
    selectorIndex.addEventListener("change", (evento) => {
        cargarClimaIndex(evento.target.value);
    });
    cargarClimaIndex(selectorIndex.value);
}
