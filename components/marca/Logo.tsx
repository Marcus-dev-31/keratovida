import { Ojo } from "./Ojo";
import estilos from "./Logo.module.css";

// Logo de KeratoVida: la "o" de "Kerato" es el ojo.
// El lector de pantalla lee el texto oculto "KeratoVida" y saltea
// la parte visible, que para él diría "Kerat Vida".

export function Logo() {
  return (
    <span className={estilos.logo}>
      <span className="solo-lector">KeratoVida</span>
      <span aria-hidden="true" className={estilos.palabra}>
        Kerat
        <span className={estilos.ojo}>
          <Ojo />
        </span>
        Vida
      </span>
    </span>
  );
}