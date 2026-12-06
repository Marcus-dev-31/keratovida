"use client";

import { useId, useRef } from "react";
import { XIcon } from "@phosphor-icons/react";
import { SelectorTexto } from "./SelectorTexto";
import { SelectorTema } from "./SelectorTema";
import estilos from "./BotonAa.module.css";

export function BotonAa() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  function abrir() {
    dialogo.current?.showModal();
  }

  function cerrar() {
    dialogo.current?.close();
  }

  // Tocar el fondo oscuro de afuera también cierra el panel
  function cerrarAlTocarAfuera(evento: React.MouseEvent<HTMLDialogElement>) {
    if (evento.target === dialogo.current) {
      cerrar();
    }
  }

  return (
    <>
      <button
        type="button"
        className={estilos.boton}
        onClick={abrir}
        aria-haspopup="dialog"
      >
        Aa
        <span className="solo-lector">: tamaño de texto y tema</span>
      </button>

      <dialog
        ref={dialogo}
        aria-labelledby={idTitulo}
        className={estilos.dialogo}
        onClick={cerrarAlTocarAfuera}
      >
        <div className={estilos.panel}>
          <div className={estilos.cabecera}>
            <h2 id={idTitulo} className={estilos.titulo}>
              Tamaño y tema
            </h2>
            <button type="button" className={estilos.cerrar} onClick={cerrar}>
              <XIcon weight="bold" aria-hidden="true" />
              Cerrar
            </button>
          </div>
          <SelectorTexto />
          <SelectorTema />
        </div>
      </dialog>
    </>
  );
}
