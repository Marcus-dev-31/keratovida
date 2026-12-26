import type { Ref } from "react";
import { WarningCircleIcon } from "@phosphor-icons/react/ssr";
import estilos from "./ResumenErrores.module.css";

type Props = {
  ref?: Ref<HTMLDivElement>;
  titulo: string;
  campos?: { id: string; etiqueta: string }[];
};

// Cartel arriba del formulario: dice qué falta y lleva a cada campo.
// tabIndex={-1} permite enviarle el foco por código, sin sumarlo al Tab.
export function ResumenErrores({ ref, titulo, campos = [] }: Props) {
  return (
    <div ref={ref} tabIndex={-1} role="alert" className={estilos.resumen}>
      <p className={estilos.titulo}>
        <WarningCircleIcon
          weight="bold"
          aria-hidden="true"
          className={estilos.icono}
        />
        {titulo}
      </p>
      {campos.length > 0 && (
        <ul className={estilos.lista}>
          {campos.map(({ id, etiqueta }) => (
            <li key={id}>
              <a href={`#${id}`}>{etiqueta}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
