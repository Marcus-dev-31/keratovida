import Link from "next/link";
import { Logo } from "@/components/marca/Logo";
import estilos from "./Encabezado.module.css";
import { BotonAa } from "@/components/accesibilidad/BotonAa";

export function Encabezado() {
  return (
    <header className={estilos.encabezado}>
      <Link href="/" className={estilos.inicio}>
        <Logo />
      </Link>
      <BotonAa />
      {/* Fase 4: acceso a la cuenta */}
    </header>
  );
}
