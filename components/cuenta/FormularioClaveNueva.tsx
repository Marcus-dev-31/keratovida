"use client";

import type { SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Boton } from "@/components/ui/Boton";
import { CampoClave } from "@/components/ui/CampoClave";
import { useFormulario } from "@/hooks/formulario";
import { authClient } from "@/lib/auth-client";
import { esquemaClaveNueva } from "@/lib/validacion";
import { ResumenErrores } from "./ResumenErrores";
import estilos from "./Formulario.module.css";

export function FormularioClaveNueva({ token }: { token: string }) {
  const router = useRouter();
  const formulario = useFormulario({ clave: "" });
  const { cartel, datos, errores, aviso, enviando } = formulario;

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;

    const resultado = esquemaClaveNueva.safeParse(datos);
    if (!resultado.success) {
      formulario.avisar(
        "Revisá el dato marcado.",
        z.flattenError(resultado.error).fieldErrors,
      );
      return;
    }

    formulario.empezarEnvio();
    try {
      const { error } = await authClient.resetPassword({
        newPassword: resultado.data.clave,
        token,
      });
      if (!error) {
        // replace: con "atrás" no se vuelve a un link que ya se usó
        router.replace("/entrar?clave=nueva");
        return;
      }
      if (error.code === "INVALID_TOKEN") {
        router.replace("/nueva-clave"); // Sin token, la página explica qué hacer
        return;
      }
      formulario.avisar(
        error.status === 429
          ? "Hubo muchos intentos. Esperá un minuto y probá de nuevo."
          : "No pudimos cambiar tu contraseña. Probá de nuevo.",
      );
    } catch {
      formulario.avisar(
        "No hay conexión. Revisá tu internet y probá de nuevo.",
      );
    }
    formulario.terminarEnvio();
  }

  return (
    <form onSubmit={enviar} noValidate className={estilos.formulario}>
      {aviso && <ResumenErrores ref={cartel} titulo={aviso.titulo} />}
      <CampoClave
        id="clave"
        name="clave"
        etiqueta="Contraseña nueva"
        ayuda="Mínimo 8 caracteres."
        autoComplete="new-password"
        value={datos.clave}
        onChange={formulario.cambiar}
        error={errores.clave?.[0]}
      />
      <Boton
        type="submit"
        variante="principal"
        anchoCompleto
        aria-disabled={enviando}
      >
        {enviando ? "Guardando…" : "Guardar contraseña"}
      </Boton>
    </form>
  );
}