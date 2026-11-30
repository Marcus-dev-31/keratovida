"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Tema = "claro" | "oscuro" | "alto-contraste";
export type TamanoTexto = "normal" | "grande" | "muy-grande";

const CLAVE = "kv-preferencias";

// El <html> es la única fuente de verdad: el script anti-parpadeo le pone
// data-theme y data-texto, y este contexto los lee y los cambia.
// Esta función avisa a React cada vez que esos atributos cambian.
function suscribirse(avisar: () => void) {
  const observador = new MutationObserver(avisar);
  observador.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-texto"],
  });
  return () => observador.disconnect();
}

// Guarda solo lo que la persona eligió, sin pisar lo demás.
function guardar(cambio: Partial<{ tema: Tema; texto: TamanoTexto }>) {
  try {
    const actual = JSON.parse(localStorage.getItem(CLAVE) || "{}");
    localStorage.setItem(CLAVE, JSON.stringify({ ...actual, ...cambio }));
  } catch {
    // Sin localStorage, la preferencia dura hasta cerrar la pestaña
  }
}

type ValorPreferencias = {
  tema: Tema;
  texto: TamanoTexto;
  cambiarTema: (tema: Tema) => void;
  cambiarTexto: (texto: TamanoTexto) => void;
};

const PreferenciasContext = createContext<ValorPreferencias | null>(null);

export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const tema = useSyncExternalStore(
    suscribirse,
    () => (document.documentElement.dataset.theme ?? "claro") as Tema, // en el navegador
    () => "claro" as Tema, // en el servidor
  );

  const texto = useSyncExternalStore(
    suscribirse,
    () => (document.documentElement.dataset.texto ?? "normal") as TamanoTexto,
    () => "normal" as TamanoTexto,
  );

  function cambiarTema(nuevo: Tema) {
    document.documentElement.dataset.theme = nuevo;
    guardar({ tema: nuevo });
  }

  function cambiarTexto(nuevo: TamanoTexto) {
    document.documentElement.dataset.texto = nuevo;
    guardar({ texto: nuevo });
  }

  return (
    <PreferenciasContext value={{ tema, texto, cambiarTema, cambiarTexto }}>
      {children}
    </PreferenciasContext>
  );
}

export function usePreferencias() {
  const valor = useContext(PreferenciasContext);
  if (!valor) {
    throw new Error("usePreferencias tiene que usarse dentro de <PreferenciasProvider>");
  }
  return valor;
}