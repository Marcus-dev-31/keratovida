import type { Metadata } from "next";
import Link from "next/link";
import { FormularioEntrar } from "@/components/cuenta/FormularioEntrar";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function Entrar() {
  return (
    <main>
      <h1>Hola de nuevo</h1>
      <p>Entrá para reseñar, publicar y guardar tus cosas.</p>
      <FormularioEntrar />
      <p>
        ¿Todavía no tenés cuenta? <Link href="/registro">Crear una cuenta</Link>
      </p>
      <p>Para leer la guía y el directorio no hace falta cuenta.</p>
    </main>
  );
}
