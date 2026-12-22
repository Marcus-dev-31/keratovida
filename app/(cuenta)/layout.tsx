import { EncabezadoCuenta } from "@/components/estructura/EncabezadoCuenta";
import estilos from "./layout.module.css";

// Layout de las pantallas de cuenta: registro, inicio de sesión, perfil…
// Son enfocadas: no llevan la barra de navegación.

export default function LayoutCuenta({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={estilos.marco}>
      <EncabezadoCuenta />
      {children}
    </div>
  );
}
