import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { FormularioEntrar } from "@/components/cuenta/FormularioEntrar";
import { ResumenErrores } from "@/components/cuenta/ResumenErrores";
import estilos from "./page.module.css";

export const metadata: Metadata = {
  title: "Entrar",
};

export default async function Entrar({ searchParams }: PageProps<"/entrar">) {
  // Los links de los emails traen hasta acá. Si uno falló, Better Auth
  // agrega "error".
  const { verificado, error, clave } = await searchParams;
  const listo = clave
    ? "Tu contraseña quedó cambiada. Ya podés entrar."
    : verificado && !error && "Tu email quedó verificado. Ya podés entrar.";

  return (
    <main>
      <h1>Hola de nuevo</h1>
      <p>Entrá para reseñar, publicar y guardar tus cosas.</p>
      {listo && (
        <p role="status" className={estilos.verificado}>
          <CheckCircleIcon
            weight="bold"
            aria-hidden="true"
            className={estilos.icono}
          />
          {listo}
        </p>
      )}
      {verificado && error && (
        <div className={estilos.fallo}>
          <ResumenErrores titulo="Ese link venció o no es válido. Entrá con tu email y tu contraseña y te mandamos otro." />
        </div>
      )}
      <FormularioEntrar />
      <p>
        <Link href="/recuperar">¿Olvidaste tu contraseña?</Link>
      </p>
      <p>
        ¿Todavía no tenés cuenta? <Link href="/registro">Crear una cuenta</Link>
      </p>
      <p>Para leer la guía y el directorio no hace falta cuenta.</p>
    </main>
  );
}
