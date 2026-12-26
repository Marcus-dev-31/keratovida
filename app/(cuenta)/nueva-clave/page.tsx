import type { Metadata } from "next";
import { FormularioClaveNueva } from "@/components/cuenta/FormularioClaveNueva";
import { EnlaceBoton } from "@/components/ui/EnlaceBoton";

export const metadata: Metadata = {
  title: "Contraseña nueva",
  // La dirección lleva el token: no se la pasamos a ningún otro sitio
  referrer: "no-referrer",
  robots: { index: false },
};

export default async function NuevaClave({
  searchParams,
}: PageProps<"/nueva-clave">) {
  const { token } = await searchParams;

  if (typeof token !== "string") {
    return (
      <main>
        <h1>Ese link ya no sirve</h1>
        <p>
          Vencen a los 30 minutos y se usan una sola vez. Pedí otro y te llega
          enseguida.
        </p>
        <EnlaceBoton href="/recuperar" variante="principal">
          Pedir otro link
        </EnlaceBoton>
      </main>
    );
  }

  return (
    <main>
      <h1>Elegí tu contraseña nueva</h1>
      <p>
        Al guardarla, se cierra tu sesión en todos los dispositivos donde
        estuviera abierta.
      </p>
      <FormularioClaveNueva token={token} />
    </main>
  );
}
