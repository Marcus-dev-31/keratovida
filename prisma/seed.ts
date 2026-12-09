// Datos de ejemplo para desarrollo. TODO es inventado: el repositorio es público.
// Los emails usan @example.com, un dominio reservado que nunca pertenece a nadie.
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Falta DATABASE_URL en el archivo .env");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

const DOMINIO_EJEMPLO = "@example.com";

async function main() {
  // Freno de seguridad: si hay algún usuario con un email real, no se borra nada.
  const usuariosReales = await prisma.user.count({
    where: { NOT: { email: { endsWith: DOMINIO_EJEMPLO } } },
  });
  if (usuariosReales > 0) {
    throw new Error(
      `Hay ${usuariosReales} usuario(s) que no son de ejemplo. El seed se cancela para no borrar datos reales.`,
    );
  }

  // Limpieza: borrar los usuarios arrastra en cascada todo lo suyo.
  // Lugares y artículos no dependen de un usuario, así que se borran aparte.
  await prisma.$transaction([
    prisma.lugar.deleteMany(),
    prisma.articulo.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  // ── Usuarios ──────────────────────────────────
  const admin = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: "Admin Demo",
      email: `admin${DOMINIO_EJEMPLO}`,
      emailVerified: true,
      rol: "admin",
      perfil: { create: { pais: "Argentina", ciudad: "Buenos Aires" } },
    },
  });

  const luz = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: "Luz",
      email: `luz${DOMINIO_EJEMPLO}`,
      emailVerified: true,
      perfil: {
        create: {
          pais: "Argentina",
          ciudad: "Buenos Aires",
          ojosAfectados: "ambos",
          tratamientos: ["crosslinking", "lentes_especiales"],
        },
      },
    },
  });

  const tomas = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: "Tomás",
      email: `tomas${DOMINIO_EJEMPLO}`,
      emailVerified: true,
      perfil: {
        create: {
          pais: "México",
          ciudad: "Guadalajara",
          ojosAfectados: "derecho",
          tratamientos: ["trasplante"],
        },
      },
    },
  });

  const sinVerificar = await prisma.user.create({
    data: {
      id: randomUUID(),
      name: "Cuenta sin verificar",
      email: `nueva${DOMINIO_EJEMPLO}`,
      emailVerified: false,
      perfil: { create: { pais: "Chile", ciudad: "Santiago" } },
    },
  });

  // ── Lugares ───────────────────────────────────
  const optica = await prisma.lugar.create({
    data: {
      nombre: "Óptica de Ejemplo Centro",
      pais: "Argentina",
      ciudad: "Buenos Aires",
      tipo: "optica",
      especialidades: ["esclerales", "rgp"],
      estado: "aprobado",
      creadoPorId: luz.id,
    },
  });

  const clinica = await prisma.lugar.create({
    data: {
      nombre: "Clínica Ocular Ficticia",
      pais: "México",
      ciudad: "Guadalajara",
      tipo: "clinica",
      especialidades: ["crosslinking", "anillos", "trasplante"],
      estado: "aprobado",
      creadoPorId: tomas.id,
    },
  });

  await prisma.lugar.create({
    data: {
      nombre: "Consultorio Inventado",
      pais: "Argentina",
      ciudad: "Córdoba",
      tipo: "oftalmologo",
      especialidades: ["crosslinking"],
      estado: "pendiente", // Para probar la lista de pendientes del panel de administración
      creadoPorId: luz.id,
    },
  });

  // ── Reseñas ───────────────────────────────────
  await prisma.resena.create({
    data: {
      lugarId: optica.id,
      usuarioId: luz.id,
      texto:
        "Texto de ejemplo: me atendieron con paciencia y probé varias lentes.",
      calificacion: 5,
      precioConcepto: "escleral",
      precioMonto: "450000",
      precioMoneda: "ARS",
    },
  });

  const resenaTomas = await prisma.resena.create({
    data: {
      lugarId: optica.id,
      usuarioId: tomas.id,
      texto: "Texto de ejemplo: buena atención, hubo que esperar el turno.",
      calificacion: 4,
    },
  });

  await prisma.resena.create({
    data: {
      lugarId: clinica.id,
      usuarioId: tomas.id,
      texto: "Texto de ejemplo: me explicaron cada paso antes de empezar.",
      calificacion: 5,
      precioConcepto: "consulta",
      precioMonto: "900",
      precioMoneda: "MXN",
    },
  });

  // ── Experiencias ──────────────────────────────
  const experienciaLuz = await prisma.experiencia.create({
    data: {
      usuarioId: luz.id,
      categoria: "crosslinking",
      tiempo: "de_6_a_12_meses",
      descripcion:
        "Texto de ejemplo: los primeros días fueron los más incómodos.",
      recomendacion: "si",
      valoracion: 4,
      pais: "Argentina",
      ciudad: "Buenos Aires",
      muestraDatosSalud: true,
    },
  });

  await prisma.experiencia.create({
    data: {
      usuarioId: tomas.id,
      categoria: "trasplante",
      tiempo: "mas_de_1_anio",
      descripcion: "Texto de ejemplo: la recuperación llevó su tiempo.",
      recomendacion: "depende",
      recomendacionDetalle: "Texto de ejemplo: depende de cada caso.",
      valoracion: 5,
      pais: "México",
      ciudad: "Guadalajara",
    },
  });

  const experienciaEnRevision = await prisma.experiencia.create({
    data: {
      usuarioId: luz.id,
      categoria: "lentes_especiales",
      tiempo: "de_1_a_6_meses",
      descripcion:
        "Texto de ejemplo: experiencia oculta para probar la moderación.",
      recomendacion: "no",
      valoracion: 2,
      pais: "Argentina",
      ciudad: "Buenos Aires",
      visibilidad: "en_revision",
    },
  });

  // ── Guía ──────────────────────────────────────
  await prisma.articulo.createMany({
    data: [
      {
        titulo: "Primeros pasos después del diagnóstico",
        slug: "primeros-pasos",
        contenido:
          "Contenido de ejemplo. El texto real lo escribe el administrador.",
        categoria: "diagnostico_reciente",
        destacado: true,
        publicado: true,
      },
      {
        titulo: "Qué es el crosslinking",
        slug: "que-es-el-crosslinking",
        contenido: "Borrador de ejemplo, sin publicar.",
        categoria: "crosslinking",
        publicado: false,
      },
    ],
  });

  // ── Interacción ───────────────────────────────
  await prisma.like.createMany({
    data: [
      { usuarioId: tomas.id, experienciaId: experienciaLuz.id },
      { usuarioId: luz.id, resenaId: resenaTomas.id },
    ],
  });

  await prisma.reporte.create({
    data: {
      reportanteId: tomas.id,
      experienciaId: experienciaEnRevision.id,
      motivo: "Reporte de ejemplo para probar la cola de moderación.",
    },
  });

  await prisma.bloqueo.create({
    data: { bloqueadorId: luz.id, bloqueadoId: sinVerificar.id },
  });

  console.log(
    `Seed listo: 4 usuarios (admin: ${admin.email}), 3 lugares, 3 reseñas, 3 experiencias, 2 artículos.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
