import axe from "axe-core";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { siteUrl } from "@/app/data/site";
import RootLayout, { metadata } from "./layout";
import Home from "./page";

// Le layout contient <html> et <body> : on écrit la page entière dans le
// document de test, comme le ferait le navigateur avec le HTML généré.
function loadFullPage() {
  const html = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <Home />
    </RootLayout>,
  );
  const page = new DOMParser().parseFromString(html, "text/html");
  document.replaceChild(
    document.importNode(page.documentElement, true),
    document.documentElement,
  );
}

describe("Layout racine", () => {
  it("déclare la page en français", () => {
    loadFullPage();

    expect(document.documentElement).toHaveAttribute("lang", "fr");
  });

  it("n'a aucune erreur d'accessibilité détectée par axe sur la page entière", async () => {
    loadFullPage();

    // Le <title> vient des métadonnées, que Next.js ajoute à la compilation et
    // pas le composant : cette règle est vérifiée sur le site généré (T14).
    const { violations } = await axe.run(document, {
      rules: { "document-title": { enabled: false } },
    });

    expect(violations).toEqual([]);
  });
});

describe("Référencement commun à tout le site", () => {
  it("annonce le métier et la ville dans le titre et la description", () => {
    expect(metadata.title).toBe(
      "Création de site web à Lille | Commerces et artisans",
    );
    expect(metadata.description).toBe(
      "Développeur web à Lille, je crée le site de votre commerce et je le fais évoluer avec vous. Réponse sous 24 h, devis gratuit, un seul interlocuteur.",
    );
  });

  it("construit les adresses complètes à partir de l'adresse du site", () => {
    expect(new URL(String(metadata.metadataBase)).origin).toBe(siteUrl);
  });

  it("présente le site en français lors d'un partage", () => {
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      locale: "fr_FR",
      siteName: "Mathéo, développeur web à Lille",
    });
  });

  // Next.js transmet les métadonnées du layout à toutes les pages : une adresse
  // officielle placée ici désignerait l'accueil depuis les autres pages.
  it("laisse chaque page déclarer sa propre adresse officielle", () => {
    expect(metadata.alternates?.canonical).toBeUndefined();
  });

  // À inverser au vrai lancement, une fois les mentions légales complètes.
  it("cache tout le site aux moteurs de recherche pendant la version de test", () => {
    expect(metadata.robots).toMatchObject({ index: false });
  });
});
