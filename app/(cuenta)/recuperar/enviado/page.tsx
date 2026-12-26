import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Revisá tu email",
};

export default function RecuperarEnviado() {
  return (
    <main>
      <h1>Revisá tu email</h1>
      <p>
        Si el email está registrado, te enviamos un link para elegir una
        contraseña nueva. Vence en 30 minutos.
      </p>
      <h2>¿No te llegó?</h2>
      <ul>
        <li>Esperá unos minutos y mirá en spam o correo no deseado.</li>
        <li>
          Fijate que el email esté bien escrito y{" "}
          <Link href="/recuperar">pedilo de nuevo</Link>.
        </li>
      </ul>
    </main>
  );
}
