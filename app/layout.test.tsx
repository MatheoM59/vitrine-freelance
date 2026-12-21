import axe from "axe-core";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout from "./layout";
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
