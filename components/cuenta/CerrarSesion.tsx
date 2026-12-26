"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SignOutIcon } from "@phosphor-icons/react";
import { Boton } from "@/components/ui/Boton";
import { authClient } from "@/lib/auth-client";
import { ResumenErrores } from "./ResumenErrores";
import estilos from "./Formulario.module.css";

export function CerrarSesion() {
  const router = useRouter();
  const [cerrando, setCerrando] = useState(false);
  const [fallo, setFallo] = useState(false);

  async function cerrar() {
    if (cerrando) return;
    setFallo(false);
    setCerrando(true);

    try {
      const { error } = await authClient.signOut();
      if (!error) {
        router.push("/");
        router.refresh();
        return;
      }
    } catch {
      // Sin conexión: se avisa igual que cualquier otro problema
    }
    // Es importante avisar: en un celular prestado, creer que se cerró
    // la sesión cuando no se cerró es un riesgo
    setFallo(true);
    setCerrando(false);
  }

  return (
    <div className={estilos.formulario}>
      {fallo && (
        <ResumenErrores titulo="No pudimos cerrar tu sesión. Seguís conectado. Revisá tu internet y probá de nuevo." />
      )}
      <Boton anchoCompleto onClick={cerrar} aria-disabled={cerrando}>
        <SignOutIcon weight="bold" aria-hidden="true" />
        {cerrando ? "Cerrando sesión…" : "Cerrar sesión"}
      </Boton>
    </div>
  );
}
