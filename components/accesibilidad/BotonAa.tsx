"use client";

import { useId, useRef } from "react";
import { Boton } from "@/components/ui/Boton";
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
      <Boton
        variante="superficie"
        compacto
        onClick={abrir}
        aria-haspopup="dialog"
      >
        Aa
        <span className="solo-lector">: tamaño de texto y tema</span>
      </Boton>

      <dialog
        ref={dialogo}
        aria-labelledby={idTitulo}
        className={estilos.dialogo}
        onClick={cerrarAlTocarAfuera}
      >
        <div className={estilos.panel}>
          <h2 id={idTitulo} className={estilos.titulo}>
            Tamaño y tema
          </h2>
          <SelectorTexto />
          <SelectorTema />
          <Boton variante="principal" anchoCompleto onClick={cerrar}>
            Listo
          </Boton>
        </div>
      </dialog>
    </>
  );
}
