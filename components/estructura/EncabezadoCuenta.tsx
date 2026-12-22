import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/marca/Logo";
import { BotonAa } from "@/components/accesibilidad/BotonAa";
import { EnlaceBoton } from "@/components/ui/EnlaceBoton";
import estilos from "./EncabezadoCuenta.module.css";

// Encabezado de las pantallas de cuenta: sin navegación, para que la persona
// se concentre en el formulario. "Aa" queda a mano por si necesita agrandar
// el texto antes de escribir su contraseña.
export function EncabezadoCuenta() {
  return (
    <header className={estilos.encabezado}>
      <div className={estilos.fila}>
        <div className={estilos.volver}>
          <EnlaceBoton href="/" variante="superficie" compacto>
            <ArrowLeftIcon weight="bold" aria-hidden="true" />
            <span>
              Volver<span className="solo-lector"> al inicio</span>
            </span>
          </EnlaceBoton>
        </div>
        <div className={estilos.logo}>
          <Logo />
        </div>
        <div className={estilos.aa}>
          <BotonAa />
        </div>
      </div>
    </header>
  );
}
