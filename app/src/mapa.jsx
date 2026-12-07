import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import MapaExplorador from "./components/MapaExplorador.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <main className="mapa-standalone">
      <MapaExplorador />
    </main>
  </StrictMode>,
);
