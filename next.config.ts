import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Pour ouvrir « npm run dev » depuis un téléphone sur le même Wi-Fi : sans
  // ça, Next.js bloque son JavaScript. Sans effet sur le site compilé.
  allowedDevOrigins: ["192.168.*.*"],
  // L'optimisation d'images de Next.js demande un serveur, absent en export statique.
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
