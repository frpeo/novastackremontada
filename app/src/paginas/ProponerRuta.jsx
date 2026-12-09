import { useCallback, useState } from "react";
import { Link } from "react-router";
import FormularioSugerencia from "../components/FormularioSugerencia.jsx";
import MapaExplorador from "../components/MapaExplorador.jsx";
import Sugerencias from "../components/Sugerencias.jsx";
import "./ProponerRuta.css";

export default function ProponerRuta() {
  const [ubicacion, setUbicacion] = useState(null);
  const [sector, setSector] = useState("");
  const [actualizacion, setActualizacion] = useState(0);
  const seleccionarUbicacion = useCallback((nuevaUbicacion) => {
    setUbicacion(nuevaUbicacion);
    setSector(nuevaUbicacion?.display_name || "");
  }, []);

  return (
    <section className="pagina-proponer-ruta" aria-labelledby="titulo-proponer-ruta">
      <h1 id="titulo-proponer-ruta">Proponer ruta</h1>
      <div className="proponer-ruta__ubicacion">
        <MapaExplorador
          titulo="Ubicación de la ruta"
          onLocationSelected={seleccionarUbicacion}
        />
      </div>
      <div className="proponer-ruta__comunidad">
        <Sugerencias
          tipo="nueva_ruta"
          titulo="Sugerencias de la comunidad"
          actualizacion={actualizacion}
        />
        <FormularioSugerencia
          tipo="nueva_ruta"
          sectorExterno={sector}
          onSectorChange={setSector}
          ubicacion={ubicacion}
          onCreada={() => setActualizacion((actual) => actual + 1)}
        />
      </div>
      <Link to="/rutas" className="boton proponer-ruta__volver">
        Volver al catálogo
      </Link>
    </section>
  );
}
