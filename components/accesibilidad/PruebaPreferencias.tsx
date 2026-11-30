"use client";

import {
  usePreferencias,
  type Tema,
  type TamanoTexto,
} from "@/hooks/preferencias";

// Componente TEMPORAL para probar el contexto. Se borra en el paso 2.6.

const temas: Tema[] = ["claro", "oscuro", "alto-contraste"];
const tamanos: TamanoTexto[] = ["normal", "grande", "muy-grande"];

export function PruebaPreferencias() {
  const { tema, texto, cambiarTema, cambiarTexto } = usePreferencias();

  return (
    <section>
      <h2>Prueba de preferencias (temporal)</h2>
      <p>
        Tema actual: {tema} · Texto actual: {texto}
      </p>

      <p>Tema:</p>
      {temas.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => cambiarTema(t)}
          aria-pressed={tema === t}
        >
          {t}
        </button>
      ))}

      <p>Tamaño de texto:</p>
      {tamanos.map((t) => (
        <button
          key={t}
          type="button"
          onClick={() => cambiarTexto(t)}
          aria-pressed={texto === t}
        >
          {t}
        </button>
      ))}
    </section>
  );
}