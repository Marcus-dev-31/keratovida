import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    // Phosphor trae más de 1.500 íconos: con esto Next carga solo
    // los que usamos, en lugar de procesar el paquete entero.
    optimizePackageImports: ["@phosphor-icons/react"],
  },
};

export default nextConfig;