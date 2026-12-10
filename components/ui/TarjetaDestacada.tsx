import { useId } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import estilos from "./TarjetaDestacada.module.css";

type Props = {
  etiqueta: string;
  titulo: string;
  descripcion: string;
  href: string;
  textoBoton: string;
  className?: string;
};

// Bloque principal del Inicio ("¿Te acaban de diagnosticar?").
// El ojo de fondo es decorativo y queda en la esquina, siempre fuera del texto.
export function TarjetaDestacada({
  etiqueta,
  titulo,
  descripcion,
  href,
  textoBoton,
  className,
}: Props) {
  const idTitulo = useId();
  const clases = [estilos.destacada, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={idTitulo} className={clases}>
      <svg
        className={estilos.ojo}
        viewBox="0 0 170 170"
        aria-hidden="true"
        focusable="false"
      >
        <circle className={estilos.aro} cx="85" cy="85" r="80" />
        <circle className={estilos.iris} cx="85" cy="85" r="52" />
        <circle className={estilos.pupila} cx="85" cy="85" r="24" />
        <circle className={estilos.brillo} cx="96" cy="74" r="8" />
      </svg>

      <div className={estilos.texto}>
        {/* Hueco invisible en la esquina del ojo: el texto lo rodea */}
        <span className={estilos.reserva} aria-hidden="true" />
        <span className={estilos.etiqueta}>{etiqueta}</span>
        <h2 id={idTitulo} className={estilos.titulo}>
          {titulo}
        </h2>
        <p className={estilos.descripcion}>{descripcion}</p>
      </div>

      <Link href={href} className={estilos.boton}>
        {textoBoton}
        <ArrowRightIcon weight="bold" aria-hidden="true" />
      </Link>
    </section>
  );
}
