import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Hero from "./Hero";

const title =
  "Un site qui travaille pour vous. Un développeur toujours à votre écoute.";

describe("Haut de page", () => {
  it("affiche le titre principal", () => {
    render(<Hero />);

    expect(
      screen.getByRole("heading", { level: 1, name: title }),
    ).toBeInTheDocument();
  });

  it("est la section « accueil », celle où ramène le logo", () => {
    render(<Hero />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "accueil",
    );
  });

  it("dit ce que je fais et où", () => {
    render(<Hero />);

    expect(
      screen.getByText("Création de sites web · Lille et métropole lilloise"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^Je crée le site de votre commerce/),
    ).toBeInTheDocument();
  });

  it.each([
    { name: "Parler de mon projet", href: "#contact" },
    { name: "Voir mes réalisations", href: "#realisations" },
  ])("mène à $href avec « $name »", ({ name, href }) => {
    render(<Hero />);

    expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
  });

  it("affiche ma photo avec un texte alternatif", () => {
    render(<Hero />);

    expect(
      screen.getByRole("img", { name: "Mathéo, développeur web à Lille" }),
    ).toBeInTheDocument();
  });

  it("affiche le badge « Réponse sous 24 h »", () => {
    render(<Hero />);

    // La liste des engagements contient le même texte : on l'écarte.
    expect(
      screen.getByText("Réponse sous 24 h", { ignore: "li, li *" }),
    ).toBeInTheDocument();
  });

  it("liste les trois engagements", () => {
    render(<Hero />);

    const items = within(screen.getByRole("list")).getAllByRole("listitem");

    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("Réponse sous 24 h");
    expect(items[1]).toHaveTextContent("Un seul interlocuteur");
    expect(items[2]).toHaveTextContent("Sans jargon");
  });

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Hero />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
