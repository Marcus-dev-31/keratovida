-- CreateEnum
CREATE TYPE "Rol" AS ENUM ('usuario', 'moderador', 'admin');

-- CreateEnum
CREATE TYPE "OjosAfectados" AS ENUM ('izquierdo', 'derecho', 'ambos');

-- CreateEnum
CREATE TYPE "Tratamiento" AS ENUM ('crosslinking', 'anillos', 'trasplante', 'lentes_especiales');

-- CreateEnum
CREATE TYPE "TipoLugar" AS ENUM ('optica', 'oftalmologo', 'clinica');

-- CreateEnum
CREATE TYPE "Especialidad" AS ENUM ('esclerales', 'hibridas', 'rgp', 'crosslinking', 'anillos', 'trasplante');

-- CreateEnum
CREATE TYPE "EstadoLugar" AS ENUM ('pendiente', 'aprobado', 'rechazado');

-- CreateEnum
CREATE TYPE "ConceptoPrecio" AS ENUM ('consulta', 'escleral', 'hibrida', 'rgp', 'otro');

-- CreateEnum
CREATE TYPE "Visibilidad" AS ENUM ('visible', 'en_revision');

-- CreateEnum
CREATE TYPE "CategoriaExperiencia" AS ENUM ('crosslinking', 'anillos', 'trasplante', 'lentes_especiales', 'diagnostico_reciente', 'vida_cotidiana');

-- CreateEnum
CREATE TYPE "TiempoExperiencia" AS ENUM ('menos_de_1_mes', 'de_1_a_6_meses', 'de_6_a_12_meses', 'mas_de_1_anio');

-- CreateEnum
CREATE TYPE "Recomendacion" AS ENUM ('si', 'no', 'depende');

-- CreateEnum
CREATE TYPE "EstadoReporte" AS ENUM ('abierto', 'resuelto');

-- CreateTable
CREATE TABLE "user" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "image" TEXT,
    "rol" "Rol" NOT NULL DEFAULT 'usuario',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Perfil" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "pais" TEXT NOT NULL,
    "ciudad" TEXT NOT NULL,
    "ojosAfectados" "OjosAfectados",
    "etapa" TEXT,
    "tratamientos" "Tratamiento"[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Perfil_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lugar" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "pais" TEXT NOT NULL,
    "ciudad" TEXT NOT NULL,
    "tipo" "TipoLugar" NOT NULL,
    "especialidades" "Especialidad"[],
    "telefono" TEXT,
    "web" TEXT,
    "estado" "EstadoLugar" NOT NULL DEFAULT 'pendiente',
    "creadoPorId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Lugar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Resena" (
    "id" TEXT NOT NULL,
    "lugarId" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "texto" TEXT NOT NULL,
    "calificacion" INTEGER NOT NULL,
    "precioConcepto" "ConceptoPrecio",
    "precioMonto" DECIMAL(12,2),
    "precioMoneda" CHAR(3),
    "visibilidad" "Visibilidad" NOT NULL DEFAULT 'visible',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Resena_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Experiencia" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "categoria" "CategoriaExperiencia" NOT NULL,
    "tiempo" "TiempoExperiencia" NOT NULL,
    "descripcion" TEXT NOT NULL,
    "recomendacion" "Recomendacion" NOT NULL,
    "recomendacionDetalle" TEXT,
    "valoracion" INTEGER NOT NULL,
    "fotoClave" TEXT,
    "pais" TEXT NOT NULL,
    "ciudad" TEXT NOT NULL,
    "muestraDatosSalud" BOOLEAN NOT NULL DEFAULT false,
    "visibilidad" "Visibilidad" NOT NULL DEFAULT 'visible',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Experiencia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Articulo" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "contenido" TEXT NOT NULL,
    "categoria" "CategoriaExperiencia",
    "etapa" TEXT,
    "destacado" BOOLEAN NOT NULL DEFAULT false,
    "publicado" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Articulo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Like" (
    "id" TEXT NOT NULL,
    "usuarioId" TEXT NOT NULL,
    "resenaId" TEXT,
    "experienciaId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Like_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reporte" (
    "id" TEXT NOT NULL,
    "reportanteId" TEXT NOT NULL,
    "resenaId" TEXT,
    "experienciaId" TEXT,
    "motivo" TEXT NOT NULL,
    "estado" "EstadoReporte" NOT NULL DEFAULT 'abierto',
    "resueltoPorId" TEXT,
    "resueltoEn" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reporte_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Bloqueo" (
    "id" TEXT NOT NULL,
    "bloqueadorId" TEXT NOT NULL,
    "bloqueadoId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Bloqueo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Perfil_usuarioId_key" ON "Perfil"("usuarioId");

-- CreateIndex
CREATE INDEX "Lugar_pais_ciudad_estado_idx" ON "Lugar"("pais", "ciudad", "estado");

-- CreateIndex
CREATE INDEX "Lugar_creadoPorId_idx" ON "Lugar"("creadoPorId");

-- CreateIndex
CREATE INDEX "Resena_lugarId_visibilidad_idx" ON "Resena"("lugarId", "visibilidad");

-- CreateIndex
CREATE INDEX "Resena_usuarioId_idx" ON "Resena"("usuarioId");

-- CreateIndex
CREATE INDEX "Experiencia_categoria_pais_visibilidad_createdAt_idx" ON "Experiencia"("categoria", "pais", "visibilidad", "createdAt");

-- CreateIndex
CREATE INDEX "Experiencia_usuarioId_idx" ON "Experiencia"("usuarioId");

-- CreateIndex
CREATE UNIQUE INDEX "Articulo_slug_key" ON "Articulo"("slug");

-- CreateIndex
CREATE INDEX "Like_resenaId_idx" ON "Like"("resenaId");

-- CreateIndex
CREATE INDEX "Like_experienciaId_idx" ON "Like"("experienciaId");

-- CreateIndex
CREATE UNIQUE INDEX "Like_usuarioId_resenaId_key" ON "Like"("usuarioId", "resenaId");

-- CreateIndex
CREATE UNIQUE INDEX "Like_usuarioId_experienciaId_key" ON "Like"("usuarioId", "experienciaId");

-- CreateIndex
CREATE INDEX "Reporte_estado_createdAt_idx" ON "Reporte"("estado", "createdAt");

-- CreateIndex
CREATE INDEX "Reporte_resenaId_estado_idx" ON "Reporte"("resenaId", "estado");

-- CreateIndex
CREATE INDEX "Reporte_experienciaId_estado_idx" ON "Reporte"("experienciaId", "estado");

-- CreateIndex
CREATE UNIQUE INDEX "Reporte_reportanteId_resenaId_key" ON "Reporte"("reportanteId", "resenaId");

-- CreateIndex
CREATE UNIQUE INDEX "Reporte_reportanteId_experienciaId_key" ON "Reporte"("reportanteId", "experienciaId");

-- CreateIndex
CREATE INDEX "Bloqueo_bloqueadoId_idx" ON "Bloqueo"("bloqueadoId");

-- CreateIndex
CREATE UNIQUE INDEX "Bloqueo_bloqueadorId_bloqueadoId_key" ON "Bloqueo"("bloqueadorId", "bloqueadoId");

-- AddForeignKey
ALTER TABLE "Perfil" ADD CONSTRAINT "Perfil_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lugar" ADD CONSTRAINT "Lugar_creadoPorId_fkey" FOREIGN KEY ("creadoPorId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Resena" ADD CONSTRAINT "Resena_lugarId_fkey" FOREIGN KEY ("lugarId") REFERENCES "Lugar"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Resena" ADD CONSTRAINT "Resena_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Experiencia" ADD CONSTRAINT "Experiencia_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_resenaId_fkey" FOREIGN KEY ("resenaId") REFERENCES "Resena"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Like" ADD CONSTRAINT "Like_experienciaId_fkey" FOREIGN KEY ("experienciaId") REFERENCES "Experiencia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reporte" ADD CONSTRAINT "Reporte_reportanteId_fkey" FOREIGN KEY ("reportanteId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reporte" ADD CONSTRAINT "Reporte_resenaId_fkey" FOREIGN KEY ("resenaId") REFERENCES "Resena"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reporte" ADD CONSTRAINT "Reporte_experienciaId_fkey" FOREIGN KEY ("experienciaId") REFERENCES "Experiencia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reporte" ADD CONSTRAINT "Reporte_resueltoPorId_fkey" FOREIGN KEY ("resueltoPorId") REFERENCES "user"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bloqueo" ADD CONSTRAINT "Bloqueo_bloqueadorId_fkey" FOREIGN KEY ("bloqueadorId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Bloqueo" ADD CONSTRAINT "Bloqueo_bloqueadoId_fkey" FOREIGN KEY ("bloqueadoId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Reglas que Prisma no puede expresar en el esquema (agregadas a mano)

-- Calificación y valoración: de 1 a 5
ALTER TABLE "Resena" ADD CONSTRAINT "Resena_calificacion_rango" CHECK ("calificacion" BETWEEN 1 AND 5);
ALTER TABLE "Experiencia" ADD CONSTRAINT "Experiencia_valoracion_rango" CHECK ("valoracion" BETWEEN 1 AND 5);

-- Un like o un reporte apunta a exactamente un contenido: una reseña o una experiencia
ALTER TABLE "Like" ADD CONSTRAINT "Like_un_contenido" CHECK (num_nonnulls("resenaId", "experienciaId") = 1);
ALTER TABLE "Reporte" ADD CONSTRAINT "Reporte_un_contenido" CHECK (num_nonnulls("resenaId", "experienciaId") = 1);