import Link from "next/link";
import type { Icon } from "@phosphor-icons/react";
import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import { Azulejo } from "./Azulejo";
import estilos from "./Tarjeta.module.css";

type Props = {
  href: string;
  titulo: string;
  descripcion: string;
  Icono: Icon;
  className?: string;
};

// Tarjeta que se toca entera: todo el rectángulo es un solo link.
// Adentro: azulejo con ícono, título, una línea de descripción y una flecha.
// Va dentro de una lista (<ul><li>) que arma la pantalla que la usa.
export function Tarjeta({ href, titulo, descripcion, Icono, className }: Props) {
  const clases = [estilos.tarjeta, className].filter(Boolean).join(" ");

  return (
    <Link href={href} className={clases}>
      <span className={estilos.contenido}>
        <Azulejo Icono={Icono} className={estilos.icono} />
        <span className={estilos.textos}>
          <span className={estilos.titulo}>{titulo}</span>
          <span className={estilos.descripcion}>{descripcion}</span>
        </span>
        <CaretRightIcon weight="bold" aria-hidden="true" className={estilos.flecha} />
      </span>
    </Link>
  );
}