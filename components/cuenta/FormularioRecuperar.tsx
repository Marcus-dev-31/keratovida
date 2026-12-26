"use client";

import type { SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Boton } from "@/components/ui/Boton";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { useFormulario } from "@/hooks/formulario";
import { authClient } from "@/lib/auth-client";
import { esquemaRecuperar } from "@/lib/validacion";
import { ResumenErrores } from "./ResumenErrores";
import estilos from "./Formulario.module.css";

export function FormularioRecuperar() {
  const router = useRouter();
  const formulario = useFormulario({ email: "" });
  const { cartel, datos, errores, aviso, enviando } = formulario;

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;

    const resultado = esquemaRecuperar.safeParse(datos);
    if (!resultado.success) {
      formulario.avisar(
        "Revisá el dato marcado.",
        z.flattenError(resultado.error).fieldErrors,
      );
      return;
    }

    formulario.empezarEnvio();
    try {
      const { error } = await authClient.requestPasswordReset(resultado.data);
      if (!error) {
        // Va siempre a la misma página, exista o no el email
        router.push("/recuperar/enviado");
        return;
      }
      formulario.avisar(
        error.status === 429
          ? "Hubo muchos intentos. Esperá un minuto y probá de nuevo."
          : "No pudimos mandar el email. Probá de nuevo.",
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
      <CampoTexto
        id="email"
        name="email"
        etiqueta="Email"
        type="email"
        ayuda="El que usaste para crear tu cuenta."
        autoComplete="email"
        value={datos.email}
        onChange={formulario.cambiar}
        error={errores.email?.[0]}
      />
      <Boton
        type="submit"
        variante="principal"
        anchoCompleto
        aria-disabled={enviando}
      >
        {enviando ? "Enviando…" : "Mandame el link"}
      </Boton>
    </form>
  );
}
