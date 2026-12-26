import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";

// Lo que comparten todos los formularios: los datos, los errores de cada
// campo, el cartel de aviso y si se está enviando.
export function useFormulario<Datos extends Record<string, string>>(
  inicial: Datos,
) {
  type Errores = Partial<Record<keyof Datos, string[]>>;

  const cartel = useRef<HTMLDivElement>(null);
  const [datos, setDatos] = useState(inicial);
  const [errores, setErrores] = useState<Errores>({});
  const [aviso, setAviso] = useState<{ titulo: string } | null>(null);
  const [enviando, setEnviando] = useState(false);

  // Cuando aparece un aviso, el foco va al cartel
  useEffect(() => {
    if (aviso) cartel.current?.focus();
  }, [aviso]);

  function cambiar(evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = evento.target;
    setDatos((previos) => ({ ...previos, [name]: value }));
    setErrores((previos) => ({ ...previos, [name]: undefined }));
  }

  function avisar(titulo: string, nuevos: Errores = {}) {
    setErrores(nuevos);
    setAviso({ titulo });
  }

  function empezarEnvio() {
    setErrores({});
    setAviso(null);
    setEnviando(true);
  }

  return {
    cartel,
    datos,
    errores,
    aviso,
    enviando,
    cambiar,
    avisar,
    empezarEnvio,
    terminarEnvio: () => setEnviando(false),
  };
}
