"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Boton } from "@/components/ui/Boton";
import { CampoClave } from "@/components/ui/CampoClave";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { authClient } from "@/lib/auth-client";
import { esquemaEntrar } from "@/lib/validacion";
import { ResumenErrores } from "./ResumenErrores";
import estilos from "./Formulario.module.css";

type Errores = { email?: string[]; clave?: string[] };
type Aviso = { titulo: string };

export function FormularioEntrar() {
  const router = useRouter();
  const cartel = useRef<HTMLDivElement>(null);
  const [datos, setDatos] = useState({ email: "", clave: "" });
  const [errores, setErrores] = useState<Errores>({});
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const [enviando, setEnviando] = useState(false);

  // Cuando aparece un aviso, el foco va al cartel
  useEffect(() => {
    if (aviso) cartel.current?.focus();
  }, [aviso]);

  function cambiar(evento: ChangeEvent<HTMLInputElement>) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => ({ ...previos, [name]: undefined }));
  }

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;

    const resultado = esquemaEntrar.safeParse(datos);
    if (!resultado.success) {
      setErrores(z.flattenError(resultado.error).fieldErrors);
      setAviso({ titulo: "Revisá los datos marcados." });
      return;
    }

    setErrores({});
    setAviso(null);
    setEnviando(true);
    const { email, clave } = resultado.data;

    try {
      const { error } = await authClient.signIn.email({
        email,
        password: clave,
      });
      if (!error) {
        router.push("/");
        router.refresh();
        return;
      }
      if (error.status === 401) {
        // El mismo mensaje para todos los casos: no revela si el email existe
        setAviso({
          titulo:
            "No pudimos entrar. Revisá el email y la contraseña. Si todavía no verificaste tu cuenta, buscá en tu correo: te mandamos un link nuevo.",
        });
      } else if (error.status === 429) {
        setAviso({
          titulo: "Hubo muchos intentos. Esperá un minuto y probá de nuevo.",
        });
      } else {
        setAviso({ titulo: "No pudimos entrar. Probá de nuevo." });
      }
    } catch {
      setAviso({
        titulo: "No hay conexión. Revisá tu internet y probá de nuevo.",
      });
    }
    setEnviando(false);
  }

  return (
    <form onSubmit={enviar} noValidate className={estilos.formulario}>
      {aviso && <ResumenErrores ref={cartel} titulo={aviso.titulo} />}
      <CampoTexto
        id="email"
        name="email"
        etiqueta="Email"
        type="email"
        autoComplete="email"
        value={datos.email}
        onChange={cambiar}
        error={errores.email?.[0]}
      />
      <CampoClave
        id="clave"
        name="clave"
        etiqueta="Contraseña"
        autoComplete="current-password"
        value={datos.clave}
        onChange={cambiar}
        error={errores.clave?.[0]}
      />
      <Boton
        type="submit"
        variante="principal"
        anchoCompleto
        aria-disabled={enviando}
      >
        {enviando ? "Entrando…" : "Entrar"}
      </Boton>
    </form>
  );
}
