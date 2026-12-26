import Link from "next/link";
import { AccesoCuenta } from "./AccesoCuenta";
import { Logo } from "@/components/marca/Logo";
import { BotonAa } from "@/components/accesibilidad/BotonAa";
import estilos from "./Encabezado.module.css";

export function Encabezado() {
  return (
    <header className={estilos.encabezado}>
      <div className={estilos.fila}>
        <Link href="/" className={estilos.inicio}>
          <Logo />
        </Link>
        <div className={estilos.acciones}>
          <BotonAa />
          <AccesoCuenta />
        </div>
      </div>
    </header>
  );
}
