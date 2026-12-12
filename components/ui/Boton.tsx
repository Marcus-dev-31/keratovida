import type { ComponentProps } from "react";
import estilos from "./Boton.module.css";

type Props = ComponentProps<"button"> & {
  variante?: "principal" | "secundario" | "superficie";
  compacto?: boolean;
  anchoCompleto?: boolean;
};

export function Boton({
  variante = "secundario",
  compacto = false,
  anchoCompleto = false,
  type = "button",
  className,
  ...resto
}: Props) {
  const clases = [
    estilos.boton,
    estilos[variante],
    compacto && estilos.compacto,
    anchoCompleto && estilos.anchoCompleto,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={clases} {...resto} />;
}
