import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./prisma";
import { esquemaRegistro } from "./validacion";

const RUTA_REGISTRO = "/sign-up/email";

export const auth = betterAuth({
  // transaction: la cuenta, su contraseña y su sesión se guardan todas o ninguna
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  emailAndPassword: {
    enabled: true,
  },
  // Freno para quien prueba muchas contraseñas o crea cuentas en serie.
  // Cuenta los intentos por dirección de internet, en ventanas de 60 segundos.
  rateLimit: {
    enabled: true,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60, max: 5 },
    },
  },
  user: {
    additionalFields: {
      rol: {
        type: ["usuario", "moderador", "admin"],
        required: false,
        defaultValue: "usuario",
        input: false, // Nadie puede elegir su rol al registrarse
      },
    },
  },
  hooks: {
    // Antes de registrar: revisar los datos con nuestras reglas
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== RUTA_REGISTRO) return;

      const resultado = esquemaRegistro.safeParse({
        apodo: ctx.body?.name,
        email: ctx.body?.email,
        clave: ctx.body?.password,
        pais: ctx.body?.pais,
        ciudad: ctx.body?.ciudad,
      });
      if (!resultado.success) {
        throw new APIError("BAD_REQUEST", {
          code: "DATOS_INVALIDOS",
          message: "Hay datos para revisar.",
        });
      }

      // Seguir solo con los datos ya limpios: lo que no está acá, no pasa
      const { apodo, email, clave, pais, ciudad } = resultado.data;
      return {
        context: {
          body: { name: apodo, email, password: clave, pais, ciudad },
        },
      };
    }),
  },
  databaseHooks: {
    user: {
      create: {
        // Después de crear la cuenta: crear su perfil
        after: async (usuario, ctx) => {
          try {
            await prisma.perfil.create({
              data: {
                usuarioId: usuario.id,
                pais: ctx?.body.pais,
                ciudad: ctx?.body.ciudad,
              },
            });
          } catch (error) {
            // Sin perfil no hay cuenta: la borramos para que pueda reintentar
            console.error("No se pudo crear el perfil", error);
            await prisma.user.delete({ where: { id: usuario.id } });
            throw new APIError("INTERNAL_SERVER_ERROR", {
              code: "REGISTRO_INCOMPLETO",
              message: "No pudimos crear tu cuenta. Probá de nuevo.",
            });
          }
        },
      },
    },
  },
  plugins: [nextCookies()], // Tiene que ser el último de la lista
});
