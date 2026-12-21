import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

function crearCliente() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("Falta DATABASE_URL en las variables de entorno");
  }

  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl }),
  });
}

const globalConPrisma = globalThis as unknown as {
  prisma?: ReturnType<typeof crearCliente>;
};

export const prisma = globalConPrisma.prisma ?? crearCliente();

// En desarrollo, Next.js recarga este archivo con cada cambio.
// Guardar el cliente en globalThis evita abrir conexiones nuevas cada vez.
if (process.env.NODE_ENV !== "production") {
  globalConPrisma.prisma = prisma;
}
