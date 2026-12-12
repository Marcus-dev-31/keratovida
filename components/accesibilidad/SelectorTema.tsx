"use client";

import { CheckIcon } from "@phosphor-icons/react";

import { useId } from "react";
import { usePreferencias, type Tema } from "@/hooks/preferencias";
import estilos from "./Selector.module.css";

const opciones: { valor: Tema; nombre: string }[] = [
  { valor: "claro", nombre: "Claro" },
  { valor: "oscuro", nombre: "Oscuro" },
  { valor: "alto-contraste", nombre: "Alto contraste" },
];

export function SelectorTema() {
  const { tema, cambiarTema } = usePreferencias();
  const grupo = useId();

  return (
    <fieldset className={estilos.grupo}>
      <legend className={estilos.titulo}>Tema</legend>
      <div className={estilos.opciones}>
        {opciones.map(({ valor, nombre }) => (
          <label key={valor} className={estilos.opcion}>
            <input
              type="radio"
              name={grupo}
              value={valor}
              checked={tema === valor}
              onChange={() => cambiarTema(valor)}
              className={estilos.radio}
            />
            {/* Muestra: un cuadradito pintado con los colores de ese tema */}
            <span
              data-theme={valor}
              className={estilos.muestraTema}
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
