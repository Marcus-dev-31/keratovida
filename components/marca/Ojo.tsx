import estilos from "./Ojo.module.css";

// El ojo de KeratoVida: reemplaza la "o" del logo y es el favicon.
// Es decorativo (aria-hidden): quien usa lector de pantalla escucha
// "KeratoVida" por el texto oculto del logo, no un dibujo.

export function Ojo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={estilos.ojo}>
      {/* Contorno: el trazo grueso de la "o", para que la palabra se siga leyendo */}
      <circle
        cx="12"
        cy="12"
        r="9.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
      />
      {/* Iris: el único lugar con el color de marca */}
      <circle cx="12" cy="12" r="5" className={estilos.iris} />
      {/* Pupila: siempre oscura, en cualquier tema */}
      <circle cx="12" cy="12" r="2.2" className={estilos.pupila} />
      {/* Brillo */}
      <circle cx="13.6" cy="10.4" r="0.9" className={estilos.brillo} />
    </svg>
  );
}
