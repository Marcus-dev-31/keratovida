import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entrar",
};

// Provisoria: en el paso 4.7 se reemplaza por el inicio de sesión real.
export default function Entrar() {
  return (
    <main>
      <h1>Hola de nuevo</h1>
      <p>Próximamente vas a poder crear tu cuenta e iniciar sesión.</p>
    </main>
  );
}
