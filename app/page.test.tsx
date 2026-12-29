import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Home, { metadata } from "./page";

describe("Page d'accueil", () => {
  it("affiche un seul titre principal, celui du haut de page", () => {
    render(<Home />);

    const titles = screen.getAllByRole("heading", { level: 1 });

    expect(titles).toHaveLength(1);
    expect(titles[0]).toHaveAccessibleName(
      "Un site qui travaille pour vous. Un développeur toujours à votre écoute.",
    );
  });

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Home />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });

  it("permet d'aller directement au contenu principal avec le lien d'évitement", () => {
    render(<Home />);

    const skipLink = screen.getByRole("link", { name: "Aller au contenu" });
    const main = screen.getByRole("main");

    expect(main).toHaveAttribute("id");
    expect(skipLink).toHaveAttribute("href", `#${main.id}`);
  });

  it("affiche le bandeau des engagements juste après le haut de page", () => {
    render(<Home />);

    const sections = within(screen.getByRole("main")).getAllByRole("region");

    expect(sections[0]).toHaveAttribute("id", "accueil");
    expect(sections[1]).toHaveAccessibleName("Mes engagements");
  });

  it("affiche les réalisations juste après les services", () => {
    render(<Home />);

    const sections = within(screen.getByRole("main")).getAllByRole("region");

    expect(sections[2]).toHaveAttribute("id", "services");
    expect(sections[3]).toHaveAccessibleName(
      "Des sites pensés pour les commerces.",
    );
  });

  it("affiche les services juste après le bandeau des engagements", () => {
    render(<Home />);

    const main = within(screen.getByRole("main"));
    const services = main.getByRole("region", {
      name: "Plus de clients, moins de soucis.",
    });

    expect(main.getAllByRole("region")[2]).toBe(services);
  });

  it("affiche « Comment ça marche » juste après les réalisations", () => {
    render(<Home />);

    const main = within(screen.getByRole("main"));
    const steps = main.getByRole("region", {
      name: "Quatre étapes, et vous n'avez rien de technique à faire.",
    });

    expect(main.getAllByRole("region")[4]).toBe(steps);
  });

  it("affiche « Qui suis-je » juste après « Comment ça marche »", () => {
    render(<Home />);

    const main = within(screen.getByRole("main"));
    const about = main.getByRole("region", {
      name: "Un développeur du coin, qui décroche.",
    });

    expect(main.getAllByRole("region")[5]).toBe(about);
  });

  // Pas « juste après » : « Qui suis-je » (T9) viendra se placer entre les deux.
  it("affiche les questions après « Comment ça marche »", () => {
    render(<Home />);

    const main = within(screen.getByRole("main"));
    const ids = main
      .getAllByRole("region")
      .map((section) => section.getAttribute("id"));

    expect(ids).toContain("questions");
    expect(ids.indexOf("questions")).toBeGreaterThan(ids.indexOf("methode"));
  });

  it("affiche le contact juste après les questions, en dernière section", () => {
    render(<Home />);

    const ids = within(screen.getByRole("main"))
      .getAllByRole("region")
      .map((section) => section.getAttribute("id"));

    expect(ids.slice(-2)).toEqual(["questions", "contact"]);
  });

  it("se termine par le pied de page, hors du contenu principal", () => {
    render(<Home />);

    const footer = screen.getByRole("contentinfo");

    expect(screen.getByRole("main")).not.toContainElement(footer);
    expect(
      within(footer).getByRole("link", { name: "Mentions légales" }),
    ).toBeInTheDocument();
  });

  it("déclare la racine du site comme adresse officielle", () => {
    expect(metadata).toMatchObject({ alternates: { canonical: "/" } });
  });

  it("contient une seule fiche « entreprise locale » pour les moteurs de recherche", () => {
    const { container } = render(<Home />);

    expect(
      container.querySelectorAll('script[type="application/ld+json"]'),
    ).toHaveLength(1);
  });
});
