import Link from "next/link";
import { UserIcon } from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/marca/Logo";
import { BotonAa } from "@/components/accesibilidad/BotonAa";
import { EnlaceBoton } from "@/components/ui/EnlaceBoton";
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
          {/* Fase 4: con sesión iniciada, pasa a ser el acceso al perfil */}
          <EnlaceBoton href="/entrar" variante="superficie" compacto>
            <UserIcon weight="bold" aria-hidden="true" />
            Entrar
          </EnlaceBoton>
        </div>
      </div>
    </header>
  );
}
