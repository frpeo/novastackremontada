const CIUDADES = {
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

let controladorActual = null;

function describirCielo(codigo) {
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

function describirIcono(codigo) {
    if (codigo === 0) return "☀️";
    if (codigo <= 3) return "⛅";
    if (codigo === 45 || codigo === 48) return "🌫️";
    if (codigo <= 67) return "🌧️";
    if (codigo <= 77) return "🌨️";
    if (codigo <= 82) return "🌦️";
    if (codigo >= 95) return "⛈️";
    return "🌡️";
}

function redondear(valor) {
    return Number.isFinite(valor) ? Math.round(valor) : null;
}

function mostrarEstado(mensaje) {
    const estado = document.querySelector("#clima-estado");
    if (estado) estado.textContent = mensaje;
}

function mostrarCarga() {
    document.querySelector(".icono-grande").textContent = "⏳";
    document.querySelector(".icono-grande").setAttribute("aria-label", "Cargando clima");
    document.querySelector(".temperatura").innerHTML = "--<span>°C</span>";
    document.querySelector(".estado").textContent = "Cargando";
    document.querySelector("#humedad-actual").textContent = "-- %";
    document.querySelector("#viento-actual").textContent = "-- km/h";
    document.querySelector("#sensacion-actual").textContent = "-- °C";
    document.querySelectorAll(".dia").forEach((dia) => {
        dia.querySelector(".icono-dia").textContent = "--";
        dia.querySelector(".dia-estado").textContent = "Cargando";
        dia.querySelector(".dia-temps").innerHTML = "<strong>--°</strong> / --°";
    });
}

async function cargarClima(ciudadId) {
    const ciudad = CIUDADES[ciudadId];
    if (!ciudad) return;

    if (controladorActual) controladorActual.abort();
    controladorActual = new AbortController();
    mostrarCarga();
    mostrarEstado(`Cargando clima de ${ciudad.nombre}…`);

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
        const respuesta = await fetch(url, {
            signal: controladorActual.signal,
        });
        if (!respuesta.ok) {
            throw new Error(`Open-Meteo respondió ${respuesta.status}.`);
        }

        const datos = await respuesta.json();
        const actual = datos.current;
        const diario = datos.daily;
        if (
            !actual ||
            !diario ||
            !Array.isArray(diario.time) ||
            !Array.isArray(diario.weather_code) ||
            !Array.isArray(diario.temperature_2m_max) ||
            !Array.isArray(diario.temperature_2m_min)
        ) {
            throw new Error("Open-Meteo devolvió datos incompletos.");
        }

        const temperatura = redondear(actual.temperature_2m);
        const humedad = redondear(actual.relative_humidity_2m);
        const sensacion = redondear(actual.apparent_temperature);
        const viento = redondear(actual.wind_speed_10m);
        const codigo = actual.weather_code;
        if (
            temperatura === null ||
            humedad === null ||
            sensacion === null ||
            viento === null ||
            !Number.isFinite(codigo)
        ) {
            throw new Error("Open-Meteo devolvió valores climáticos inválidos.");
        }

        const descripcion = describirCielo(codigo);
        const icono = describirIcono(codigo);
        document.querySelector(".icono-grande").textContent = icono;
        document.querySelector(".icono-grande").setAttribute("aria-label", descripcion);
        document.querySelector(".temperatura").innerHTML = `${temperatura}<span>°C</span>`;
        document.querySelector(".estado").textContent = descripcion;
        document.querySelector(".lugar").textContent = `${ciudad.nombre}, hoy`;
        document.querySelector("#humedad-actual").textContent = `${humedad} %`;
        document.querySelector("#viento-actual").textContent = `${viento} km/h`;
        document.querySelector("#sensacion-actual").textContent = `${sensacion} °C`;

        const etiquetas = ["Hoy", "Mañana", "Pasado mañana"];
        document.querySelectorAll(".dia").forEach((dia, indice) => {
            const maxima = redondear(diario.temperature_2m_max[indice]);
            const minima = redondear(diario.temperature_2m_min[indice]);
            const codigoDia = diario.weather_code[indice];
            if (
                maxima === null ||
                minima === null ||
                !Number.isFinite(codigoDia)
            ) {
                throw new Error("Open-Meteo devolvió el pronóstico incompleto.");
            }

            dia.querySelector("h3").textContent = etiquetas[indice];
            dia.querySelector(".icono-dia").textContent = describirIcono(codigoDia);
            dia.querySelector(".dia-estado").textContent = describirCielo(codigoDia);
            dia.querySelector(".dia-temps").innerHTML =
                `<strong>${maxima}°</strong> / ${minima}°`;
        });

        mostrarEstado(`Clima actualizado para ${ciudad.nombre}.`);
    } catch (error) {
        if (error.name === "AbortError") return;
        console.error(error);
        mostrarEstado("No se pudo cargar el clima. Intenta nuevamente.");
        document.querySelector(".estado").textContent = "Clima no disponible";
        document.querySelector(".lugar").textContent = `${ciudad.nombre}`;
    } finally {
        controladorActual = null;
    }
}

const selectorCiudad = document.querySelector("#ciudad");
if (selectorCiudad) {
    selectorCiudad.addEventListener("change", (evento) => {
        cargarClima(evento.target.value);
    });
    cargarClima(selectorCiudad.value);
}
