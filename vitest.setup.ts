import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// next/font ne fonctionne qu'à la compilation par Next.js : dans les tests,
// chaque police (Inter, Space_Grotesk…) renvoie des noms de classe factices.
vi.mock("next/font/google", () => {
  const font = () => ({
    className: "police-test",
    variable: "police-test-variable",
    style: { fontFamily: "police-test" },
  });
  return new Proxy(
    {},
    {
      get: (_, name) => (name === "then" ? undefined : font),
      has: () => true,
    },
  );
});

afterEach(() => {
  cleanup();
});
