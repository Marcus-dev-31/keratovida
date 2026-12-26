import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

const rutas = toNextJsHandler(auth);

export const GET = rutas.GET;

export async function POST(pedido: Request) {
  const respuesta = await rutas.POST(pedido);
  if (respuesta.status !== 403) return respuesta;

  // Con la contraseña correcta pero sin verificar, Better Auth contesta 403.
  // Lo cambiamos por la misma respuesta que da una contraseña equivocada:
  // si no, serviría para averiguar qué emails tienen cuenta.
  const cuerpo = await respuesta
    .clone()
    .json()
    .catch(() => null);
  if (cuerpo?.code !== "EMAIL_NOT_VERIFIED") return respuesta;

  return Response.json(
    {
      message: "Invalid email or password",
      code: "INVALID_EMAIL_OR_PASSWORD",
    },
    { status: 401, statusText: "UNAUTHORIZED" },
  );
}
