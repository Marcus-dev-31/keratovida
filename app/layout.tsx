import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { ScriptPreferencias } from "@/components/accesibilidad/ScriptPreferencias";
import { PreferenciasProvider } from "@/hooks/preferencias";
import { PrimeraApertura } from "@/components/accesibilidad/PrimeraApertura";

// Tipografía diseñada por el Braille Institute para baja visión.
// next/font la descarga al compilar y la sirve desde nuestro propio dominio:
// el navegador del usuario nunca se conecta a Google.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  display: "swap",
  // Next no tiene las medidas de esta fuente para ajustar el reemplazo
  // automáticamente: indicamos fuentes del sistema sin serifas.
  fallback: ["system-ui", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "KeratoVida",
    template: "%s · KeratoVida",
  },
  description:
    "Ópticas, especialistas y experiencias de pacientes con queratocono, en español.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <ScriptPreferencias />
      </head>
      <body className={atkinson.className}>
        <PreferenciasProvider>
          {children}
          <PrimeraApertura />
        </PreferenciasProvider>
      </body>
    </html>
  );
}
