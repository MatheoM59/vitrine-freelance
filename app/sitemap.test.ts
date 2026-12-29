import { describe, expect, it } from "vitest";
import { siteUrl } from "@/app/data/site";
import sitemap from "./sitemap";

describe("Sitemap", () => {
  // Les mentions légales sont en noindex jusqu'à la mise en ligne (T16) :
  // les annoncer ici enverrait un signal contraire à Google.
  it("contient l'accueil, et pas les mentions légales", () => {
    expect(sitemap().map(({ url }) => url)).toEqual([siteUrl]);
  });
});
