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
  // El link del email trae hasta acá. Si falló, Better Auth agrega "error".
  const { verificado, error } = await searchParams;

  return (
    <main>
      <h1>Hola de nuevo</h1>
      <p>Entrá para reseñar, publicar y guardar tus cosas.</p>
      {verificado && !error && (
        <p role="status" className={estilos.verificado}>
          <CheckCircleIcon
            weight="bold"
            aria-hidden="true"
            className={estilos.icono}
          />
          Tu email quedó verificado. Ya podés entrar.
        </p>
      )}
      {verificado && error && (
        <div className={estilos.fallo}>
          <ResumenErrores titulo="Ese link venció o no es válido. Entrá con tu email y tu contraseña y te mandamos otro." />
        </div>
      )}
      <FormularioEntrar />
      <p>
        ¿Todavía no tenés cuenta? <Link href="/registro">Crear una cuenta</Link>
      </p>
      <p>Para leer la guía y el directorio no hace falta cuenta.</p>
    </main>
  );
}
