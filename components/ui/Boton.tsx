import type { ComponentProps } from "react";
import estilos from "./Boton.module.css";

type Props = ComponentProps<"button"> & {
  variante?: "principal" | "secundario" | "superficie";
  compacto?: boolean;
};

// Botón base de KeratoVida: 44 px de alto mínimo, borde visible en colores
// forzados, tipografía de la app y foco del teclado. Acepta todo lo que acepta
// un <button> normal (onClick, disabled, aria-*, etc.).
export function Boton({
  variante = "secundario",
  compacto = false,
  type = "button",
  className,
  ...resto
}: Props) {
  const clases = [
    estilos.boton,
    estilos[variante],
    compacto && estilos.compacto,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={clases} {...resto} />;
}
