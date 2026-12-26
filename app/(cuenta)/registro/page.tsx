import type { Metadata } from "next";
import Link from "next/link";
import { FormularioRegistro } from "@/components/cuenta/FormularioRegistro";

export const metadata: Metadata = {
  title: "Creá tu cuenta",
};

export default function Registro() {
  return (
    <main>
      <h1>Creá tu cuenta</h1>
      <p>Es gratis. Solo te pedimos lo necesario.</p>
      <FormularioRegistro />
      <p>
        ¿Ya tenés cuenta? <Link href="/entrar">Iniciar sesión</Link>
      </p>
    </main>
  );
}
