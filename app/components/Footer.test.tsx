import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Footer from "./Footer";

describe("Pied de page", () => {
  it("présente l'activité et la ville", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      "Mathéo · création de sites web pour commerces et artisans à Lille et dans la métropole lilloise",
    );
  });

  it.each([
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "Confidentialité", href: "/mentions-legales#confidentialite" },
  ])("mène à $href avec « $name »", ({ name, href }) => {
    render(<Footer />);

    const footer = within(screen.getByRole("contentinfo"));

    expect(footer.getByRole("link", { name })).toHaveAttribute("href", href);
  });

  it("n'a aucune erreur d'accessibilité détectée par axe", async () => {
    const { container } = render(<Footer />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
