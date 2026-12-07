import { useCallback, useState } from "react";
import FormularioSugerencia from "../components/FormularioSugerencia.jsx";
import MapaExplorador from "../components/MapaExplorador.jsx";
import Sugerencias from "../components/Sugerencias.jsx";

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
      <h1 id="titulo-proponer-ruta">Propón una ruta para EcoRuta</h1>
      <p>
        Busca un lugar público en Chile para ubicar la propuesta. No ingreses domicilios
        particulares ni información personal o confidencial.
      </p>
      <MapaExplorador onLocationSelected={seleccionarUbicacion} />
      <FormularioSugerencia
        tipo="nueva_ruta"
        sectorExterno={sector}
        onSectorChange={setSector}
        ubicacion={ubicacion}
        onCreada={() => setActualizacion((actual) => actual + 1)}
      />
      <Sugerencias
        tipo="nueva_ruta"
        titulo="Propuestas de la comunidad"
        actualizacion={actualizacion}
      />
    </section>
  );
}
