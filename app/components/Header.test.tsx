import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Header from "./Header";

const sectionLinks = [
  { name: "Services", href: "#services" },
  { name: "Réalisations", href: "#realisations" },
  { name: "Comment ça marche", href: "#methode" },
  { name: "Questions", href: "#questions" },
];

function openMobileMenu() {
  const user = userEvent.setup();
  render(<Header />);
  const button = screen.getByRole("button", { name: "Menu" });
  return { user, button };
}

describe("En-tête", () => {
  it("affiche le logo « Mathéo », qui ramène en haut de page", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: /^Mathéo/ })).toHaveAttribute(
      "href",
      "#accueil",
    );
  });

  it("mène à chaque section depuis le menu principal", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", {
      name: "Navigation principale",
    });
    for (const { name, href } of sectionLinks) {
      expect(within(nav).getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  it("mène au formulaire de contact avec « Me contacter »", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "Me contacter" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("n'a aucune erreur d'accessibilité détectée par axe, menu fermé", async () => {
    const { container } = render(<Header />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});

describe("Menu téléphone", () => {
  it("est fermé au départ", () => {
    const { button } = openMobileMenu();

    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("navigation", { name: "Menu mobile" }),
    ).not.toBeInTheDocument();
  });

  it("s'ouvre au clic et affiche les liens vers les sections", async () => {
    const { user, button } = openMobileMenu();

    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("navigation", { name: "Menu mobile" });
    for (const { name, href } of sectionLinks) {
      expect(within(menu).getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  it("se referme avec Échap et rend le curseur clavier au bouton", async () => {
    const { user, button } = openMobileMenu();
    await user.click(button);
    const menu = screen.getByRole("navigation", { name: "Menu mobile" });
    within(menu).getByRole("link", { name: "Services" }).focus();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("navigation", { name: "Menu mobile" }),
    ).not.toBeInTheDocument();
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });

  it("se referme quand on choisit un lien", async () => {
    const { user, button } = openMobileMenu();
    await user.click(button);
    const menu = screen.getByRole("navigation", { name: "Menu mobile" });

    await user.click(within(menu).getByRole("link", { name: "Questions" }));

    expect(
      screen.queryByRole("navigation", { name: "Menu mobile" }),
    ).not.toBeInTheDocument();
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("n'a aucune erreur d'accessibilité détectée par axe, menu ouvert", async () => {
    const { user, button } = openMobileMenu();
    await user.click(button);

    const { violations } = await axe.run(document.body);

    expect(violations).toEqual([]);
  });
});

describe("En-tête affiché hors de l'accueil", () => {
  it("ramène à l'accueil avec le logo, le menu principal et « Me contacter »", () => {
    render(<Header homePath="/" />);

    const nav = within(
      screen.getByRole("navigation", { name: "Navigation principale" }),
    );
    expect(screen.getByRole("link", { name: /^Mathéo/ })).toHaveAttribute(
      "href",
      "/#accueil",
    );
    for (const { name, href } of sectionLinks) {
      expect(nav.getByRole("link", { name })).toHaveAttribute(
        "href",
        `/${href}`,
      );
    }
    expect(screen.getByRole("link", { name: "Me contacter" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });

  it("ramène à l'accueil avec le menu téléphone", async () => {
    const user = userEvent.setup();
    render(<Header homePath="/" />);

    await user.click(screen.getByRole("button", { name: "Menu" }));

    const menu = within(
      screen.getByRole("navigation", { name: "Menu mobile" }),
    );
    for (const { name, href } of sectionLinks) {
      expect(menu.getByRole("link", { name })).toHaveAttribute(
        "href",
        `/${href}`,
      );
    }
  });

  it("garde le lien d'évitement sur la page en cours", () => {
    render(<Header homePath="/" />);

    expect(
      screen.getByRole("link", { name: "Aller au contenu" }),
    ).toHaveAttribute("href", "#contenu");
  });
});
