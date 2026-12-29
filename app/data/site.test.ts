import { describe, expect, it } from "vitest";
import { siteUrl } from "./site";

describe("Adresse du site", () => {
  // Le sitemap et la fiche d'entreprise ajoutent un chemin derrière : une barre
  // finale ou un chemin en trop donnerait des adresses fausses.
  it("est en https, sans chemin ni barre à la fin", () => {
    const url = new URL(siteUrl);

    expect(url.protocol).toBe("https:");
    expect(siteUrl).toBe(url.origin);
  });

  // « .example » est réservé et ne mène nulle part : l'image de partage ne
  // s'afficherait pas.
  it("n'est plus une adresse provisoire en .example", () => {
    expect(new URL(siteUrl).hostname).not.toMatch(/\.example$/);
  });
});
