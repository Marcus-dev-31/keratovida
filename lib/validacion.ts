import { z } from "zod";
import { PAISES } from "./paises";

// Reglas de los datos que entran a la app. Las usan el formulario, para
// avisar rápido, y el servidor, que es el que decide.

export const esquemaRegistro = z.object({
  apodo: z
    .string()
    .trim()
    .min(2, "Escribí un apodo de al menos 2 letras.")
    .max(30, "El apodo puede tener hasta 30 letras.")
    .refine((valor) => !valor.includes("@"), {
      error: "No pongas tu email acá: el apodo lo ven todos.",
    }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(
      z.email("Revisá el email: tiene que llevar @ y un final, como “.com”."),
    ),
  // Sin trim(): los espacios pueden ser parte de la contraseña
  clave: z
    .string()
    .min(8, "La contraseña necesita al menos 8 caracteres.")
    .max(128, "La contraseña puede tener hasta 128 caracteres."),
  pais: z.enum(PAISES, "Elegí tu país."),
  ciudad: z
    .string()
    .trim()
    .min(2, "Escribí tu ciudad.")
    .max(80, "El nombre de la ciudad es demasiado largo."),
});

// El tipo sale de las reglas: si cambia una, cambia el otro
export type DatosRegistro = z.infer<typeof esquemaRegistro>;

// Para entrar no pedimos un mínimo de caracteres: solo que esté escrita.
// Si la contraseña es correcta o no, lo decide el servidor.
export const esquemaEntrar = z.object({
  email: esquemaRegistro.shape.email,
  clave: z.string().min(1, "Escribí tu contraseña."),
});

// Recuperar la contraseña: primero el email, después la clave nueva
export const esquemaRecuperar = esquemaRegistro.pick({ email: true });
export const esquemaClaveNueva = esquemaRegistro.pick({ clave: true });