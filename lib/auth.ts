import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { enviarEmail } from "./email";
import { prisma } from "./prisma";
import { esquemaRegistro } from "./validacion";

const RUTA_REGISTRO = "/sign-up/email";
const URL_APP = process.env.BETTER_AUTH_URL;

export const auth = betterAuth({
  // transaction: la cuenta, su contraseña y su sesión se guardan todas o ninguna
  database: prismaAdapter(prisma, {
    provider: "postgresql",
    transaction: true,
  }),
  emailAndPassword: {
    enabled: true,
    // Con esto, registrarse con un email ocupado responde igual que con uno
    // libre. Quien sí tiene cuenta se entera por su propio correo.
    requireEmailVerification: true,
    onExistingUserSignUp: async ({ user }) => {
      await enviarEmail({
        para: user.email,
        asunto: "Ya tenés una cuenta en KeratoVida",
        mensaje:
          "Alguien intentó crear una cuenta con este email, pero ya tenés una. Si fuiste vos, entrá con tu contraseña de siempre.",
        boton: { texto: "Entrar", url: `${URL_APP}/entrar` },
        aclaracion: "Si no fuiste vos, no hace falta que hagas nada.",
      });
    },
    resetPasswordTokenExpiresIn: 30 * 60, // 30 minutos, en segundos
    revokeSessionsOnPasswordReset: true, // Si alguien más estaba adentro, sale
    sendResetPassword: async ({ user, token }) => {
      await enviarEmail({
        para: user.email,
        asunto: "Cambiá tu contraseña de KeratoVida",
        mensaje: "Pediste una contraseña nueva. Tocá el botón para elegirla.",
        boton: {
          texto: "Elegir contraseña nueva",
          url: `${URL_APP}/nueva-clave?token=${token}`,
        },
        aclaracion:
          "El link vence en 30 minutos y sirve una sola vez. Si no lo pediste vos, ignorá este email: tu contraseña no cambia.",
      });
    },
    // Abrir ese link ya demuestra que el email es suyo: queda verificado
    onPasswordReset: async ({ user }) => {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: true },
      });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true, // Si intenta entrar sin verificar, recibe otro link
    expiresIn: 60 * 60, // 1 hora, en segundos
    sendVerificationEmail: async ({ user, token }) => {
      const destino = encodeURIComponent("/entrar?verificado=si");
      await enviarEmail({
        para: user.email,
        asunto: "Verificá tu email para entrar a KeratoVida",
        mensaje:
          "Para terminar de crear tu cuenta, confirmá que este email es tuyo.",
        boton: {
          texto: "Verificar mi email",
          url: `${URL_APP}/api/auth/verify-email?token=${token}&callbackURL=${destino}`,
        },
        aclaracion:
          "El link vence en 1 hora. Si no creaste una cuenta en KeratoVida, ignorá este email y no toques el botón.",
      });
    },
  },
  // Freno para quien prueba muchas contraseñas o crea cuentas en serie.
  // Cuenta los intentos por dirección de internet, en ventanas de 60 segundos.
  rateLimit: {
    enabled: true,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60, max: 5 },
      "/request-password-reset": { window: 60, max: 3 },
      "/reset-password": { window: 60, max: 10 },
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
  advanced: {
    // Los emails salen después de responder. Así la pantalla no espera, y lo
    // que tarda la respuesta no delata si se mandó un correo o no.
    backgroundTasks: { handler: (tarea) => after(() => tarea) },
  },
  plugins: [nextCookies()], // Tiene que ser el último de la lista
});
