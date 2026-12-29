import { defineConfig } from "@playwright/test";

const url = "http://localhost:8788";

export default defineConfig({
  testDir: "./tests/e2e",
  // « .e2e.ts » et pas « .test.ts » : Vitest prendrait ces fichiers pour les siens.
  testMatch: "**/*.e2e.ts",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: url },
  // Compile le site puis le sert comme Cloudflare Pages. Un « npm run preview »
  // déjà ouvert bloque le lancement : on testerait sinon une ancienne version.
  webServer: {
    command: "npm run preview",
    url,
    timeout: 120_000,
  },
});
