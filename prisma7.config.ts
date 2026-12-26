import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // "uselibpqcompat" es solo para el driver de la app (pg). Prisma Studio usa
    // otro, que se lo manda a la base, y la base lo rechaza. El cifrado sigue
    // activo con sslmode=require.
    url: env("DATABASE_URL").replace("uselibpqcompat=true&", ""),
  },
});
