import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Commitments from "./Commitments";

describe("Bandeau des engagements", () => {
  it("est une section nommée « Mes engagements »", () => {
    render(<Commitments />);

    expect(
      screen.getByRole("region", { name: "Mes engagements" }),
    ).toBeInTheDocument();
  });

  it("liste trois engagements", () => {
    render(<Commitments />);

    expect(
      within(screen.getByRole("list")).getAllByRole("listitem"),
    ).toHaveLength(3);
  });

  it.each([
    { position: 1, highlight: "24 h", text: "pour vous répondre, toujours" },
    {
      position: 2,
      highlight: "1",
      text: "seul interlocuteur, du début à la fin",
    },
    {
      position: 3,
      highlight: "Fixé ensemble",
      text: "le délai pour chaque modification",
    },
  ])(
    "affiche « $highlight » avec « $text » en position $position",
    ({ position, highlight, text }) => {
      render(<Commitments />);

      const item = screen.getAllByRole("listitem")[position - 1];

      expect(within(item).getByText(highlight)).toBeInTheDocument();
      expect(within(item).getByText(text)).toBeInTheDocument();
    },
  );

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Commitments />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
