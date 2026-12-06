"use client";

import { useEffect, useId, useRef } from "react";
import { Logo } from "@/components/marca/Logo";
import { SelectorTexto } from "./SelectorTexto";
import { SelectorTema } from "./SelectorTema";
import estilos from "./PrimeraApertura.module.css";

const CLAVE = "kv-bienvenida-vista";

export function PrimeraApertura() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  // Al cargar, si la persona nunca vio la bienvenida, se abre.
  useEffect(() => {
    let yaVista: boolean;
    try {
      yaVista = localStorage.getItem(CLAVE) === "si";
    } catch {
      // Sin localStorage no puedo recordarla: mejor no mostrarla en cada visita.
      yaVista = true;
    }
    if (!yaVista) {
      dialogo.current?.showModal();
    }
  }, []);

  // Se ejecuta al cerrarse de cualquier forma: Empezar, Omitir o Esc.
  function marcarVista() {
    try {
      localStorage.setItem(CLAVE, "si");
    } catch {
      // Sin localStorage, no se recuerda.
    }
  }

  function cerrar() {
    dialogo.current?.close();
  }

  return (
    <dialog
      ref={dialogo}
      aria-labelledby={idTitulo}
      className={estilos.dialogo}
      onClose={marcarVista}
    >
      <div className={estilos.contenido}>
        <Logo />

        <div>
          <h2 id={idTitulo} className={estilos.titulo}>
            Elegí cómo querés leer
          </h2>
          <p className={estilos.ayuda}>
            Mirá cómo cambia la pantalla mientras elegís. Después podés
            cambiarlo cuando quieras con el botón «Aa» de arriba.
          </p>
        </div>

        <SelectorTexto />
        <SelectorTema />

        <div className={estilos.acciones}>
          <button type="button" className={estilos.principal} onClick={cerrar}>
            Empezar
          </button>
          <button type="button" className={estilos.secundario} onClick={cerrar}>
            Omitir
          </button>
        </div>
      </div>
    </dialog>
  );
}
