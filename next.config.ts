import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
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
