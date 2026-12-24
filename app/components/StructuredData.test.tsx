import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { siteUrl } from "@/app/data/site";
import StructuredData from "./StructuredData";

const mocks = vi.hoisted(() => ({
  legalInfo: { phone: null as string | null, address: null as string | null },
}));

// Les infos sont fixées ici : les tests restent valables quand
// app/data/legal.ts change.
vi.mock("@/app/data/legal", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/app/data/legal")>()),
  legalInfo: mocks.legalInfo,
}));

beforeEach(() => {
  mocks.legalInfo.phone = null;
  mocks.legalInfo.address = null;
});

// La fiche est invisible : aucun rôle ni texte à chercher, on lit la balise
// que lisent les moteurs de recherche.
function readBusiness() {
  const { container } = render(<StructuredData />);
  const script = container.querySelector('script[type="application/ld+json"]');
  return JSON.parse(script?.textContent ?? "null");
}

describe("Fiche « entreprise locale »", () => {
  it("décrit l'activité, la ville et la zone couverte", () => {
    expect(readBusiness()).toMatchObject({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "Mathéo, développeur web",
      url: siteUrl,
      image: `${siteUrl}/matheo.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lille",
        addressCountry: "FR",
      },
      areaServed: "Lille et métropole lilloise",
    });
  });

  it("donne le téléphone au format international", () => {
    mocks.legalInfo.phone = "06 00 00 00 00";

    expect(readBusiness().telephone).toBe("+33600000000");
  });

  it("n'affiche ni téléphone vide ni emplacement à compléter quand l'info manque", () => {
    const business = readBusiness();

    expect(business).not.toHaveProperty("telephone");
    expect(JSON.stringify(business)).not.toMatch(/null|À compléter/);
  });

  // L'adresse légale peut être celle du domicile : elle reste dans les
  // mentions légales.
  it("ne donne pas la rue, même quand l'adresse légale est remplie", () => {
    mocks.legalInfo.address = "1 rue de l'Exemple, 59000 Lille";

    const business = readBusiness();

    expect(business.address).not.toHaveProperty("streetAddress");
    expect(JSON.stringify(business)).not.toContain("rue de l'Exemple");
  });
});
