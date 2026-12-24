import { describe, expect, it } from "vitest";
import { siteUrl } from "@/app/data/site";
import robots from "./robots";

describe("Fichier robots", () => {
  // Rien n'est bloqué, même les mentions légales : un moteur doit pouvoir lire
  // la page pour y voir le noindex.
  it("autorise tout le site à tous les moteurs", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("indique où trouver le sitemap", () => {
    expect(robots().sitemap).toBe(`${siteUrl}/sitemap.xml`);
  });
});
