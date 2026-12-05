import { PruebaPreferencias } from "@/components/accesibilidad/PruebaPreferencias";
import { HouseIcon } from "@phosphor-icons/react/ssr";

export default function Inicio() {
  return (
    <main>
      <h1>Inicio</h1>
      <p>Proyecto base en construcción.</p>
      <p>
        <span className="icono-texto">
          <HouseIcon weight="bold" aria-hidden="true" /> Inicio
        </span>
      </p>
      <p>
        <a href="#">Un link de prueba</a>
      </p>
      <PruebaPreferencias />
    </main>
  );
}
