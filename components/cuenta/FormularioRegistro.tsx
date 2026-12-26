"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Boton } from "@/components/ui/Boton";
import { CampoClave } from "@/components/ui/CampoClave";
import { CampoSelect } from "@/components/ui/CampoSelect";
import { CampoTexto } from "@/components/ui/CampoTexto";
import { authClient } from "@/lib/auth-client";
import { PAISES } from "@/lib/paises";
import { esquemaRegistro } from "@/lib/validacion";
import type { DatosRegistro } from "@/lib/validacion";
import { ResumenErrores } from "./ResumenErrores";
import estilos from "./Formulario.module.css";

type Campo = keyof DatosRegistro;
type Errores = Partial<Record<Campo, string[]>>;
type Aviso = { titulo: string; campos: typeof CAMPOS };

// En el orden de la pantalla: el resumen los lista así
const CAMPOS: { id: Campo; etiqueta: string }[] = [
  { id: "apodo", etiqueta: "Apodo" },
  { id: "email", etiqueta: "Email" },
  { id: "clave", etiqueta: "Contraseña" },
  { id: "pais", etiqueta: "País" },
  { id: "ciudad", etiqueta: "Ciudad" },
];

const VACIO = { apodo: "", email: "", clave: "", pais: "", ciudad: "" };

export function FormularioRegistro() {
  const router = useRouter();
  const resumen = useRef<HTMLDivElement>(null);
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const [enviando, setEnviando] = useState(false);

  // Cuando aparece un aviso, el foco va al cartel: el lector de pantalla
  // lo lee y quien usa zoom no se lo pierde.
  useEffect(() => {
    if (aviso) resumen.current?.focus();
  }, [aviso]);

  function cambiar(evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    // Al corregir un campo se va su error. El cartel queda hasta volver a
    // enviar: si se achicara mientras escribe, la pantalla se movería.
    setErrores((previos) => ({ ...previos, [name]: undefined }));
  }

  function avisarCampos(nuevos: Errores) {
    const campos = CAMPOS.filter(({ id }) => nuevos[id]);
    setErrores(nuevos);
    setAviso({
      titulo:
        campos.length === 1 ? "Revisá 1 dato" : `Revisá ${campos.length} datos`,
      campos,
    });
  }

  function avisarProblema(titulo: string) {
    setAviso({ titulo, campos: [] });
  }

  async function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return; // Evita mandar dos veces con un doble toque

    const resultado = esquemaRegistro.safeParse(datos);
    if (!resultado.success) {
      avisarCampos(z.flattenError(resultado.error).fieldErrors);
      return;
    }

    setErrores({});
    setAviso(null);
    setEnviando(true);
    const { apodo, email, clave, pais, ciudad } = resultado.data;
    // En una variable aparte porque el tipo de Better Auth no conoce
    // "pais" ni "ciudad": los usa nuestro hook en lib/auth.ts
    const cuenta = { name: apodo, email, password: clave, pais, ciudad };

    try {
      const { error } = await authClient.signUp.email(cuenta);
      if (!error) {
        router.push("/");
        router.refresh();
        return; // "enviando" sigue activo hasta cambiar de página
      }
      if (error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
        avisarCampos({ email: ["Ese email ya tiene una cuenta."] });
      } else if (error.status === 429) {
        avisarProblema(
          "Hubo muchos intentos. Esperá un minuto y probá de nuevo.",
        );
      } else {
        avisarProblema("No pudimos crear tu cuenta. Probá de nuevo.");
      }
    } catch {
      avisarProblema("No hay conexión. Revisá tu internet y probá de nuevo.");
    }
    setEnviando(false);
  }

  return (
    <form onSubmit={enviar} noValidate className={estilos.formulario}>
      {aviso && (
        <ResumenErrores
          ref={resumen}
          titulo={aviso.titulo}
          campos={aviso.campos}
        />
      )}
      <CampoTexto
        id="apodo"
        name="apodo"
        etiqueta="Apodo"
        ayuda="No hace falta tu nombre real. Es lo que van a ver los demás."
        autoComplete="nickname"
        value={datos.apodo}
        onChange={cambiar}
        error={errores.apodo?.[0]}
      />
      <CampoTexto
        id="email"
        name="email"
        etiqueta="Email"
        type="email"
        ayuda="Para verificar tu cuenta. Nunca se muestra."
        autoComplete="email"
        value={datos.email}
        onChange={cambiar}
        error={errores.email?.[0]}
      />
      <CampoClave
        id="clave"
        name="clave"
        etiqueta="Contraseña"
        ayuda="Mínimo 8 caracteres."
        autoComplete="new-password"
        value={datos.clave}
        onChange={cambiar}
        error={errores.clave?.[0]}
      />
      <CampoSelect
        id="pais"
        name="pais"
        etiqueta="País"
        textoVacio="Elegí tu país"
        opciones={PAISES}
        autoComplete="country-name"
        value={datos.pais}
        onChange={cambiar}
        error={errores.pais?.[0]}
      />
      <CampoTexto
        id="ciudad"
        name="ciudad"
        etiqueta="Ciudad"
        ayuda="Para mostrarte lugares cerca. La podés cambiar después."
        autoComplete="address-level2"
        value={datos.ciudad}
        onChange={cambiar}
        error={errores.ciudad?.[0]}
      />
      <Boton
        type="submit"
        variante="principal"
        anchoCompleto
        aria-disabled={enviando}
      >
        {enviando ? "Creando tu cuenta…" : "Crear cuenta"}
      </Boton>
    </form>
  );
}
