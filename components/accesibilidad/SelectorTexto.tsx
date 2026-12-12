"use client";

import { CheckIcon } from "@phosphor-icons/react";

import { useId } from "react";
import { usePreferencias, type TamanoTexto } from "@/hooks/preferencias";
import estilos from "./Selector.module.css";

const opciones: { valor: TamanoTexto; nombre: string }[] = [
  { valor: "normal", nombre: "Normal" },
  { valor: "grande", nombre: "Grande" },
  { valor: "muy-grande", nombre: "Muy grande" },
];

export function SelectorTexto() {
  const { texto, cambiarTexto } = usePreferencias();
  const grupo = useId();

  return (
    <fieldset className={estilos.grupo}>
      <legend className={estilos.titulo}>Tamaño de texto</legend>
      <div className={estilos.opciones}>
        {opciones.map(({ valor, nombre }) => (
          <label key={valor} className={estilos.opcion}>
            <input
              type="radio"
              name={grupo}
              value={valor}
              checked={texto === valor}
              onChange={() => cambiarTexto(valor)}
              className={estilos.radio}
            />
            {/* Muestra: "Aa" en ese tamaño, relativo al texto de la opción */}
            <span
              data-texto={valor}
              className={estilos.muestraTexto}
              aria-hidden="true"
            >
              Aa
            </span>
            <span className={estilos.nombre}>{nombre}</span>
            <CheckIcon
              weight="bold"
              aria-hidden="true"
              className={estilos.tilde}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
