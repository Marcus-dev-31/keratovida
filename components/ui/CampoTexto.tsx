import type { ComponentProps, ReactNode } from "react";
import { WarningCircleIcon } from "@phosphor-icons/react/ssr";
import estilos from "./CampoTexto.module.css";

type Props = ComponentProps<"input"> & {
  id: string; // Obligatorio: une la etiqueta, la ayuda y el error con el campo
  etiqueta: string;
  ayuda?: string;
  error?: string;
  accion?: ReactNode;
};

export function CampoTexto({
  id,
  etiqueta,
  ayuda,
  error,
  accion,
  type = "text",
  ...resto
}: Props) {
  const idAyuda = ayuda ? `${id}-ayuda` : undefined;
  const idError = error ? `${id}-error` : undefined;
  const descripcion = [idAyuda, idError].filter(Boolean).join(" ");

  return (
    <div className={estilos.campo}>
      <label htmlFor={id} className={estilos.etiqueta}>
        {etiqueta}
      </label>
      {ayuda && (
        <p id={idAyuda} className={estilos.ayuda}>
          {ayuda}
        </p>
      )}
      <div className={accion ? estilos.cajaConAccion : undefined}>
        <input
          id={id}
          type={type}
          className={estilos.entrada}
          aria-invalid={error ? true : undefined}
          aria-describedby={descripcion || undefined}
          {...resto}
        />
        {accion && <div className={estilos.accion}>{accion}</div>}
      </div>
      {error && (
        <p id={idError} className={estilos.error}>
          <WarningCircleIcon
            weight="bold"
            aria-hidden="true"
            className={estilos.iconoError}
          />
          {error}
        </p>
      )}
    </div>
  );
}
