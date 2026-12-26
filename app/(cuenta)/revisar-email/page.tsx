import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Revisá tu email",
};

// Dice lo mismo tenga o no tenga cuenta la persona: lo que corresponde
// a cada caso va en el email.
export default function RevisarEmail() {
  return (
    <main>
      <h1>Revisá tu email</h1>
      <p>
        Te mandamos un correo para terminar de crear tu cuenta. Abrilo y tocá el
        botón. El link vence en 1 hora.
      </p>
      <h2>¿No te llegó?</h2>
      <ul>
        <li>Esperá unos minutos y mirá en spam o correo no deseado.</li>
        <li>
          Si no aparece, probá <Link href="/entrar">entrar</Link> con tu email y
          tu contraseña: te mandamos otro.
        </li>
        <li>
          Si escribiste mal el email,{" "}
          <Link href="/registro">registrate de nuevo</Link>.
        </li>
      </ul>
      <p>
        Mientras tanto, podés <Link href="/">seguir usando la app</Link>: para
        leer no hace falta cuenta.
      </p>
    </main>
  );
}
