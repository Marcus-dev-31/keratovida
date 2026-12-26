import type { ComponentProps } from "react";
import { CaretDownIcon, WarningCircleIcon } from "@phosphor-icons/react/ssr";
import estilos from "./CampoTexto.module.css";

type Props = ComponentProps<"select"> & {
  id: string;
  etiqueta: string;
  ayuda?: string;
  error?: string;
  opciones: readonly string[];
  textoVacio: string; // Lo que se lee antes de elegir: "Elegí tu país"
};

export function CampoSelect({
  id,
  etiqueta,
  ayuda,
  error,
  opciones,
  textoVacio,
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
      <div className={estilos.cajaSelect}>
        <select
          id={id}
          className={estilos.entrada}
          aria-invalid={error ? true : undefined}
          aria-describedby={descripcion || undefined}
          {...resto}
        >
          <option value="">{textoVacio}</option>
          {opciones.map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>
        <CaretDownIcon
          weight="bold"
          aria-hidden="true"
          className={estilos.flecha}
        />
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
