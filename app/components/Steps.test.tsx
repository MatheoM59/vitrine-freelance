import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Steps from "./Steps";

const title = "Quatre étapes, et vous n'avez rien de technique à faire.";

describe("Section « Comment ça marche »", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<Steps />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
    expect(within(section).getByText("Comment ça marche")).toBeInTheDocument();
  });

  it("est la section « methode », celle où mène le menu", () => {
    render(<Steps />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "methode",
    );
  });

  it("présente quatre étapes dans une liste ordonnée", () => {
    render(<Steps />);

    const list = screen.getByRole("list");

    // <ul> et <ol> ont le même rôle : seule la balise dit que l'ordre compte.
    expect(list.tagName).toBe("OL");
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
  });

  it.each([
    {
      number: "01",
      name: "On discute",
      text: "Chez vous, en boutique ou par message. Vous me parlez de votre activité.",
    },
    {
      number: "02",
      name: "Je vous montre une maquette",
      text: "Vous voyez votre futur site avant de vous engager.",
    },
    {
      number: "03",
      name: "Je le construis",
      text: "Avec vos textes et vos photos. On ajuste ensemble jusqu'à ce qu'il vous plaise.",
    },
    {
      number: "04",
      name: "Il vit, je le suis",
      text: "En ligne à votre nom. Un changement ? On fixe le délai ensemble, et c'est fait.",
    },
  ])("affiche l'étape $number, « $name »", ({ number, name, text }) => {
    render(<Steps />);

    const step = screen.getAllByRole("listitem")[Number(number) - 1];

    expect(within(step).getByText(number)).toBeInTheDocument();
    expect(
      within(step).getByRole("heading", { level: 3, name }),
    ).toBeInTheDocument();
    expect(within(step).getByText(text)).toBeInTheDocument();
  });

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Steps />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
