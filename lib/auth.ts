import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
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
  plugins: [nextCookies()], // Tiene que ser el último de la lista
});
