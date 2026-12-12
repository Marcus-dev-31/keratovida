import Link from "next/link";
import type { ComponentProps } from "react";
import estilos from "./Boton.module.css";

type Props = ComponentProps<typeof Link> & {
  variante?: "principal" | "secundario" | "superficie";
  compacto?: boolean;
};

// Link con aspecto de botón. Se usa cuando la acción lleva a otra página
// ("Entrar", "Proponer un lugar"). Si la acción pasa en la misma pantalla
// (abrir un panel, enviar un formulario), va un <Boton>.
export function EnlaceBoton({
  variante = "secundario",
  compacto = false,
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

  return <Link className={clases} {...resto} />;
}