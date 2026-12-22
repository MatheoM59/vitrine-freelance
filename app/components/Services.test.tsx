import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Services from "./Services";

const title = "Plus de clients, moins de soucis.";

describe("Section services", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<Services />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
  });

  it("est la section « services », celle où mène le menu", () => {
    render(<Services />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "services",
    );
  });

  it("liste quatre services", () => {
    render(<Services />);

    expect(
      within(screen.getByRole("list")).getAllByRole("listitem"),
    ).toHaveLength(4);
  });

  it.each([
    {
      position: 1,
      name: "Un site à votre image",
      text: "Vos couleurs, vos photos, vos horaires. Clair sur téléphone comme sur ordinateur.",
    },
    {
      position: 2,
      name: "Trouvé sur Google",
      text: "Quand quelqu'un cherche votre métier dans votre ville, c'est vous qu'il voit.",
    },
    {
      position: 3,
      name: "Commandes et réservations",
      text: "Vos clients commandent ou réservent depuis votre site, sans passer par Messenger.",
    },
    {
      position: 4,
      name: "Je m'occupe du reste",
      text: "Hébergement, sécurité, mises à jour. Vous m'envoyez le changement, je le fais.",
    },
  ])(
    "affiche la carte « $name » en position $position",
    ({ position, name, text }) => {
      render(<Services />);

      const card = screen.getAllByRole("listitem")[position - 1];

      expect(
        within(card).getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument();
      expect(within(card).getByText(text)).toBeInTheDocument();
    },
  );

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Services />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
