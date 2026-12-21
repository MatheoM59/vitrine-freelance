import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Page d'accueil", () => {
  it("affiche un seul titre principal, « Site en construction »", () => {
    render(<Home />);

    const titles = screen.getAllByRole("heading", { level: 1 });

    expect(titles).toHaveLength(1);
    expect(titles[0]).toHaveAccessibleName("Site en construction");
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
});
