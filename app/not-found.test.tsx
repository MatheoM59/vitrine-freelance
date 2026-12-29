import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import NotFound, { metadata } from "./not-found";

describe("Page 404", () => {
  it("affiche un seul titre principal, qui dit que la page n'existe pas", () => {
    render(<NotFound />);

    const titles = screen.getAllByRole("heading", { level: 1 });

    expect(titles).toHaveLength(1);
    expect(titles[0]).toHaveAccessibleName("Cette page n'existe pas.");
  });

  it("explique l'erreur en français", () => {
    render(<NotFound />);

    const main = within(screen.getByRole("main"));

    expect(main.getByText("Erreur 404")).toBeInTheDocument();
    expect(
      main.getByText(
        "L'adresse contient peut-être une erreur, ou la page a été déplacée.",
      ),
    ).toBeInTheDocument();
  });

  it("a son propre titre d'onglet", () => {
    expect(metadata.title).toBe("Page introuvable | Mathéo, développeur web");
  });

  it("ramène à l'accueil avec « Retour à l'accueil »", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("link", { name: "Retour à l'accueil" }),
    ).toHaveAttribute("href", "/");
  });

  it("ramène aux sections de l'accueil depuis l'en-tête", () => {
    render(<NotFound />);

    const header = within(screen.getByRole("banner"));

    for (const { name, href } of [
      { name: /^Mathéo/, href: "/#accueil" },
      { name: "Services", href: "/#services" },
      { name: "Me contacter", href: "/#contact" },
    ]) {
      expect(header.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("affiche le pied de page", () => {
    render(<NotFound />);

    const footer = within(screen.getByRole("contentinfo"));

    expect(
      footer.getByRole("link", { name: "Mentions légales" }),
    ).toHaveAttribute("href", "/mentions-legales");
  });

  it("permet d'aller directement au contenu principal avec le lien d'évitement", () => {
    render(<NotFound />);

    const skipLink = screen.getByRole("link", { name: "Aller au contenu" });
    const main = screen.getByRole("main");

    expect(main).toHaveAttribute("id");
    expect(skipLink).toHaveAttribute("href", `#${main.id}`);
  });

  it("n'a aucune erreur détectée par axe", async () => {
    const { container } = render(<NotFound />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
