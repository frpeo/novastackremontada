const mapaCompartido = document.querySelector("#mapa-compartido");

if (mapaCompartido && ["localhost", "127.0.0.1"].includes(location.hostname)) {
  mapaCompartido.src = "http://localhost:5173/mapa.html";
} else if (mapaCompartido) {
  mapaCompartido.src = new URL("aplicacion/mapa.html", document.baseURI).href;
}
