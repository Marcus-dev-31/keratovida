import Link from "next/link";
import { Logo } from "@/components/marca/Logo";
import estilos from "./Encabezado.module.css";

export function Encabezado() {
  return (
    <header className={estilos.encabezado}>
      <Link href="/" className={estilos.inicio}>
        <Logo />
      </Link>
      {/* Paso 2.6: botón "Aa" · Fase 4: acceso a la cuenta */}
    </header>
  );
}
