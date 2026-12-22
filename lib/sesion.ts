import { cache } from "react";
import { headers } from "next/headers";
import { auth } from "./auth";

// Quién está haciendo el pedido, o null si no inició sesión.
// cache() evita repetir la consulta si varias partes de la página la piden.
export const obtenerSesion = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});
