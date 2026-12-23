import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import About from "./About";

const title = "Un développeur du coin, qui décroche.";
const placeholder = "[À compléter : téléphone]";
const phone = "06 00 00 00 00";

const mocks = vi.hoisted(() => ({
  legalInfo: { phone: null as string | null },
}));

// Le numéro est fixé ici : les tests restent valables une fois le vrai numéro
// écrit dans app/data/legal.ts.
vi.mock("@/app/data/legal", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/app/data/legal")>()),
  legalInfo: mocks.legalInfo,
}));

beforeEach(() => {
  mocks.legalInfo.phone = null;
});

describe("Section « Qui suis-je »", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<About />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
    expect(within(section).getByText("Qui suis-je")).toBeInTheDocument();
  });

  it("est la section « a-propos »", () => {
    render(<About />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "a-propos",
    );
  });

  it.each([
    "Je m'appelle Mathéo, développeur web à Lille. Je crée des sites et des applications, et je les fais pour des gens que je peux rencontrer.",
    "Je démarre, alors chaque client compte. Vous avez mon numéro, vous me parlez directement, et je prends le temps de comprendre votre métier.",
  ])("affiche le texte « %s »", (text) => {
    render(<About />);

    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it("n'affiche pas de photo : celle du haut de page suffit", () => {
    render(<About />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("montre un emplacement à compléter, sans lien, tant que le numéro manque", () => {
    render(<About />);

    expect(screen.getByText(placeholder)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("affiche le numéro sous forme de lien d'appel une fois rempli", () => {
    mocks.legalInfo.phone = phone;
    render(<About />);

    expect(screen.getByRole("link", { name: phone })).toHaveAttribute(
      "href",
      "tel:0600000000",
    );
    expect(screen.queryByText(placeholder)).not.toBeInTheDocument();
  });

  it.each([
    { state: "sans numéro", value: null },
    { state: "avec un numéro", value: phone },
  ])(
    "n'a aucune erreur d'accessibilité détectée par axe $state",
    async ({ value }) => {
      mocks.legalInfo.phone = value;
      const { container } = render(<About />);

      const { violations } = await axe.run(container);

      expect(violations).toEqual([]);
    },
  );
});
