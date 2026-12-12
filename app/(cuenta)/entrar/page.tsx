import type { Metadata } from "next";
import Link from "next/link";
import estilos from "./page.module.css";

export const metadata: Metadata = {
  title: "Entrar",
};

// Provisoria: en la Fase 4 se reemplaza por el inicio de sesión real
// (diseño en el lienzo: pantalla enfocada con "Volver", logo y "Aa").
export default function Entrar() {
  return (
    <main className={estilos.provisoria}>
      <h1>Entrar</h1>
      <p>Próximamente vas a poder crear tu cuenta e iniciar sesión.</p>
      <Link href="/">Volver al inicio</Link>
    </main>
  );
}
