import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { projects } from "@/app/data/projects";
import Projects from "./Projects";

const title = "Des sites pensés pour les commerces.";

describe("Section réalisations", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<Projects />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
  });

  it("est la section « realisations », celle où mènent le menu et le haut de page", () => {
    render(<Projects />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "realisations",
    );
  });

  it("affiche une carte par projet du fichier de données, dans le même ordre", () => {
    render(<Projects />);

    const cards = within(screen.getByRole("list")).getAllByRole("listitem");
    const cardTitles = cards.map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );

    expect(cardTitles).toEqual(projects.map((project) => project.title));
  });

  it.each([
    {
      name: "Restaurant · commande en ligne",
      text: "Les clients choisissent leurs plats et leur heure de retrait, sans téléphoner.",
    },
    {
      name: "Salon de coiffure · prise de rendez-vous",
      text: "Les clients réservent leur créneau en ligne, même quand le salon est fermé.",
    },
  ])(
    "présente « $name » comme un projet de démonstration",
    ({ name, text }) => {
      render(<Projects />);

      const card = screen
        .getAllByRole("listitem")
        .find((item) =>
          within(item).queryByRole("heading", { level: 3, name }),
        );

      expect(card).toBeDefined();
      expect(within(card!).getByText(text)).toBeInTheDocument();
      expect(
        within(card!).getByText("Projet de démonstration"),
      ).toBeInTheDocument();
    },
  );

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Projects />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
