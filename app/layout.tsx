import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

// Tipografía diseñada por el Braille Institute para baja visión.
// next/font la descarga al compilar y la sirve desde nuestro propio dominio:
// el navegador del usuario nunca se conecta a Google.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KeratoVida",
  description:
    "Ópticas, especialistas y experiencias de pacientes con queratocono, en español.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={atkinson.className}>{children}</body>
    </html>
  );
}