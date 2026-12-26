import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CerrarSesion } from "@/components/cuenta/CerrarSesion";
import { obtenerSesion } from "@/lib/sesion";

export const metadata: Metadata = {
  title: "Tu perfil",
};

// Provisoria: en el paso 4.10 se suman los datos del perfil y su edición.
export default async function Perfil() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/entrar");

  return (
    <main>
      <h1>Hola, {sesion.user.name}</h1>
      <p>Entraste con {sesion.user.email}</p>
      <CerrarSesion />
    </main>
  );
}
