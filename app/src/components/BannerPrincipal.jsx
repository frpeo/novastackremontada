import Buscador from "./Buscador.jsx";

export default function BannerPrincipal({ titulo, subtitulo }) {
  return (
    <section className="banner-principal">
      <div>
        <p className="banner-etiqueta">{subtitulo}</p>
        <h1>{titulo}</h1>
        <Buscador placeholder="Busca destinos, eventos o servicios" />
      </div>
    </section>
  );
}
