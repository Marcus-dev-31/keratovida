"use client";

import { useState } from "react";
import type { ComponentProps } from "react";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { Boton } from "./Boton";
import { CampoTexto } from "./CampoTexto";

// El tipo y el botón los maneja este componente: no se pueden pasar desde afuera
type Props = Omit<ComponentProps<typeof CampoTexto>, "type" | "accion">;

export function CampoClave(props: Props) {
  const [visible, setVisible] = useState(false);
  const Icono = visible ? EyeSlashIcon : EyeIcon;

  return (
    <CampoTexto
      {...props}
      type={visible ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      accion={
        <Boton compacto onClick={() => setVisible(!visible)}>
          <Icono weight="bold" aria-hidden="true" />
          <span>
            {visible ? "Ocultar" : "Mostrar"}
            <span className="solo-lector"> contraseña</span>
          </span>
        </Boton>
      }
    />
  );
}
