"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HouseIcon,
  MapPinIcon,
  ChatsCircleIcon,
  BookOpenIcon,
  type Icon,
} from "@phosphor-icons/react";
import estilos from "./Navegacion.module.css";

type Seccion = {
  href: string;
  texto: string;
  Icono: Icon;
};

// Mismo orden que le di al documento de producto: Inicio, Lugares, Experiencias, Guía.
const secciones: Seccion[] = [
  { href: "/", texto: "Inicio", Icono: HouseIcon },
  { href: "/directorio", texto: "Lugares", Icono: MapPinIcon },
  { href: "/experiencias", texto: "Experiencias", Icono: ChatsCircleIcon },
  { href: "/guia", texto: "Guía", Icono: BookOpenIcon },
];

export function Navegacion() {
  const ruta = usePathname();

  return (
    <nav aria-label="Principal" className={estilos.navegacion}>
      <ul className={estilos.lista}>
        {secciones.map(({ href, texto, Icono }) => {
          // El Inicio solo está activo en "/"; las demás también en sus subpáginas
          // (por ejemplo, el detalle de un lugar mantiene "Lugares" activo)
          const activa = href === "/" ? ruta === "/" : ruta.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                className={estilos.enlace}
                aria-current={activa ? "page" : undefined}
              >
                <span className={estilos.pastilla}>
                  <Icono
                    weight={activa ? "fill" : "bold"}
                    aria-hidden="true"
                    className={estilos.icono}
                  />
                </span>
                <span className={estilos.texto}>{texto}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
