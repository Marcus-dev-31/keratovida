import { Encabezado } from "@/components/estructura/Encabezado";
import { Navegacion } from "@/components/estructura/Navegacion";
import estilos from "./layout.module.css";

// Layout de las páginas públicas: Inicio, Lugares, Experiencias y Guía.
// Envuelve a las páginas de este grupo, dentro del layout raíz.

export default function LayoutPublico({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Encabezado />
      <Navegacion />
      <div className={estilos.contenido}>{children}</div>
    </>
  );
}