import {
  MapPinIcon,
  BookOpenIcon,
  ChatsCircleIcon,
} from "@phosphor-icons/react/ssr";
import { TarjetaDestacada } from "@/components/ui/TarjetaDestacada";
import { Tarjeta } from "@/components/ui/Tarjeta";
import estilos from "./page.module.css";

// Inicio: organizado por necesidad, no por módulo (Documento de Producto, "Inicio").
export default function Inicio() {
  return (
    <main className={estilos.inicio}>
      <h1 className={estilos.saludo}>Hola. ¿Qué necesitás hoy?</h1>

      {/* Fase 7: lleva al artículo "Primeros pasos después del diagnóstico" */}
      <TarjetaDestacada
        etiqueta="Para empezar"
        titulo="¿Te acaban de diagnosticar?"
        descripcion="Qué es el queratocono, qué opciones hay y dónde atenderte, paso a paso."
        href="/guia"
        textoBoton="Empezá acá"
      />

      <section aria-labelledby="titulo-seguir" className={estilos.seccion}>
        <h2 id="titulo-seguir" className={estilos.subtitulo}>
          Elegí por dónde seguir
        </h2>
        <ul className={estilos.lista}>
          <li>
            <Tarjeta
              href="/directorio"
              Icono={MapPinIcon}
              titulo="Encontrar una óptica o especialista"
              descripcion="Con reseñas de pacientes reales."
            />
          </li>
          <li>
            <Tarjeta
              href="/guia"
              Icono={BookOpenIcon}
              titulo="Entender el queratocono"
              descripcion="La enfermedad y sus tratamientos."
            />
          </li>
          <li>
            <Tarjeta
              href="/vivencias"
              Icono={ChatsCircleIcon}
              titulo="Cómo lo vivieron otros"
              descripcion="Crosslinking, anillos, trasplante y lentes."
            />
          </li>
        </ul>
      </section>

      <p className={estilos.banda}>
        Hecho por un paciente, para pacientes. Nació en un grupo de 6.400
        personas con queratocono.
      </p>
    </main>
  );
}
