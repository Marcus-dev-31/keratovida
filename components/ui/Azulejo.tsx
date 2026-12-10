import type { Icon } from "@phosphor-icons/react";
import estilos from "./Azulejo.module.css";

type Props = {
  Icono: Icon;
  className?: string;
};

// Cuadrado redondeado con un ícono adentro. Lo usan las tarjetas del Inicio
// (y después las del Directorio y la Guía). Es siempre decorativo: la tarjeta
// ya dice con texto qué es, así que el lector de pantalla lo saltea.
export function Azulejo({ Icono, className }: Props) {
  const clases = [estilos.azulejo, className].filter(Boolean).join(" ");

  return (
    <span className={clases} aria-hidden="true">
      <Icono weight="bold" />
    </span>
  );
}
