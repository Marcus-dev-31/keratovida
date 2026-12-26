import type { Metadata } from "next";
import Link from "next/link";
import { FormularioRecuperar } from "@/components/cuenta/FormularioRecuperar";

export const metadata: Metadata = {
  title: "Recuperar contraseña",
};

export default function Recuperar() {
  return (
    <main>
      <h1>¿Olvidaste tu contraseña?</h1>
      <p>Escribí tu email y te mandamos un link para elegir una nueva.</p>
      <FormularioRecuperar />
      <p>
        ¿Te acordaste? <Link href="/entrar">Entrar</Link>
      </p>
    </main>
  );
}
