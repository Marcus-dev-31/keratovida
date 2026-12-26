"use client";

import { UserIcon } from "@phosphor-icons/react";
import { EnlaceBoton } from "@/components/ui/EnlaceBoton";
import { authClient } from "@/lib/auth-client";

// "Entrar" o "Perfil", según haya sesión. Se resuelve en el navegador para
// que las páginas públicas sigan siendo las mismas para todos: así cargan
// rápido y se van a poder guardar para leer sin conexión.
export function AccesoCuenta() {
  const { data: sesion } = authClient.useSession();

  return (
    <EnlaceBoton
      href={sesion ? "/perfil" : "/entrar"}
      variante="superficie"
      compacto
    >
      <UserIcon weight="bold" aria-hidden="true" />
      {sesion ? "Perfil" : "Entrar"}
    </EnlaceBoton>
  );
}
