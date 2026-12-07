function describirCielo(codigo) {
    if (codigo === 0) return "Despejado";
    if (codigo >= 1 && codigo <= 3) return "Parcialmente nublado a nublado";
    if (codigo === 45 || codigo === 48) return "Niebla";
    if (codigo >= 51 && codigo <= 57) return "Llovizna";
    if (codigo >= 61 && codigo <= 67) return "Lluvia";
    if (codigo >= 71 && codigo <= 77) return "Nieve";
    if (codigo >= 80 && codigo <= 82) return "Chubascos";
    if (codigo >= 95 && codigo <= 99) return "Tormenta";
    return "Condición del cielo desconocida";
}

function mostrarAvisoClima(clima) {
    if (clima.temperature_2m < 8) return "Hace frío: lleva abrigo.";
    if (clima.wind_speed_10m > 40) return "Viento fuerte: toma precauciones.";
    return "Revisa las condiciones antes de salir.";
}

async function cargarClimaLugar(tarjeta) {
    const latitud = Number(tarjeta.dataset.lat);
    const longitud = Number(tarjeta.dataset.lon);
    const estado = tarjeta.querySelector(".clima-estado");
    const controlador = new AbortController();
    const url = new URL("https://api.open-meteo.com/v1/forecast");
    url.search = new URLSearchParams({
        latitude: latitud,
        longitude: longitud,
        current: "temperature_2m,wind_speed_10m,weather_code",
        timezone: "America/Santiago",
    });

    try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`Open-Meteo respondió ${respuesta.status}.`);
        const datos = await respuesta.json();
        const clima = datos.current;
        if (
            !clima ||
            !Number.isFinite(clima.temperature_2m) ||
            !Number.isFinite(clima.wind_speed_10m) ||
            !Number.isFinite(clima.weather_code)
        ) {
            throw new Error("Open-Meteo devolvió datos de clima incompletos.");
        }

        tarjeta.querySelector(".clima-temperatura").textContent =
            `${clima.temperature_2m} °C`;
        tarjeta.querySelector(".clima-viento").textContent =
            `${clima.wind_speed_10m} km/h`;
        tarjeta.querySelector(".clima-cielo").textContent =
            describirCielo(clima.weather_code);
        tarjeta.querySelector(".clima-aviso").textContent =
            mostrarAvisoClima(clima);
        estado.textContent = "Clima actualizado.";
    } catch (error) {
        console.error(error);
        estado.textContent = "No se pudo cargar el clima. Intenta más tarde.";
    }
}

document
    .querySelectorAll(".tarjeta[data-lat][data-lon]")
    .forEach((tarjeta) => cargarClimaLugar(tarjeta));
