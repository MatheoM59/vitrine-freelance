// @vitest-environment node

import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const readAppFile = (name: string) => readFile(new URL(name, import.meta.url));

describe("Image de partage", () => {
  it("est un PNG de 1200 × 630, le format attendu par les réseaux sociaux", async () => {
    const image = await readAppFile("./opengraph-image.png");

    // Un PNG commence par sa signature ; sa largeur et sa hauteur suivent,
    // aux octets 16 et 20.
    expect(image.toString("latin1", 1, 4)).toBe("PNG");
    expect(image.readUInt32BE(16)).toBe(1200);
    expect(image.readUInt32BE(20)).toBe(630);
  });

  it("a un texte alternatif qui cite Mathéo et Lille", async () => {
    const alt = (await readAppFile("./opengraph-image.alt.txt")).toString();

    expect(alt).toMatch(/Mathéo/);
    expect(alt).toMatch(/Lille/);
  });

  it("a un texte alternatif qui reprend le titre de l'accueil", async () => {
    const alt = (await readAppFile("./opengraph-image.alt.txt")).toString();

    expect(alt).toMatch(/un site qui travaille pour vous/i);
    expect(alt).toMatch(/un développeur toujours à votre écoute/i);
  });
});
