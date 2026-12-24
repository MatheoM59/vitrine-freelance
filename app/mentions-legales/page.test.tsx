import { render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LegalPage, { metadata } from "./page";

const emptyInfo = {
  name: null,
  address: null,
  email: null,
  phone: null,
  registration: null,
  vatNumber: null,
  formService: null,
  retention: null,
};

const filledInfo = {
  name: "Camille Exemple",
  address: "1 rue de l'Exemple, 59000 Lille",
  email: "camille@example.com",
  phone: "06 00 00 00 00",
  registration: "RNE 000 000 000",
  vatNumber: "FR00 000000000",
  formService: "Service Exemple",
  retention: "12 mois",
};

const mocks = vi.hoisted(() => ({ legalInfo: {} }));

// Les infos sont fixées ici : les tests restent valables une fois les vraies
// infos écrites dans app/data/legal.ts. L'hébergeur, lui, vient du vrai fichier.
vi.mock("@/app/data/legal", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/app/data/legal")>()),
  legalInfo: mocks.legalInfo,
}));

beforeEach(() => {
  Object.assign(mocks.legalInfo, emptyInfo);
});

function getSection(name: string) {
  return screen.getByRole("region", { name });
}

describe("Page mentions légales", () => {
  it("affiche un seul titre principal", () => {
    render(<LegalPage />);

    const titles = screen.getAllByRole("heading", { level: 1 });

    expect(titles).toHaveLength(1);
    expect(titles[0]).toHaveAccessibleName(
      "Mentions légales et confidentialité",
    );
  });

  it.each([
    "Éditeur du site",
    "Directeur de la publication",
    "Hébergeur",
    "Propriété intellectuelle",
    "Confidentialité",
    "Cookies",
  ])("contient la section « %s »", (name) => {
    render(<LegalPage />);

    const section = getSection(name);

    expect(
      within(section).getByRole("heading", { level: 2, name }),
    ).toBeInTheDocument();
  });

  it("donne le nom, l'adresse et le téléphone de l'hébergeur", () => {
    render(<LegalPage />);

    const section = getSection("Hébergeur");

    expect(section).toHaveTextContent("Cloudflare, Inc.");
    expect(section).toHaveTextContent("101 Townsend St");
    expect(section).toHaveTextContent("+1 (650) 319-8930");
  });

  it("indique les données du formulaire et le recours à la CNIL", () => {
    render(<LegalPage />);

    const section = getSection("Confidentialité");

    for (const data of ["nom", "e-mail", "activité", "ville", "message"]) {
      expect(section).toHaveTextContent(data);
    }
    expect(within(section).getByRole("link", { name: /CNIL/ })).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/www\.cnil\.fr\//),
    );
  });

  it("prévient que le service d'envoi garde une copie aux États-Unis", () => {
    render(<LegalPage />);

    expect(getSection("Confidentialité")).toHaveTextContent(
      "Ce prestataire garde une copie des messages pendant 30 jours, aux États-Unis.",
    );
  });

  it("nomme Resend et la durée de conservation dans les vraies infos", async () => {
    const { legalInfo } =
      await vi.importActual<typeof import("@/app/data/legal")>(
        "@/app/data/legal",
      );

    expect(legalInfo.formService).toBe("Resend");
    expect(legalInfo.retention).toBe("3 ans après notre dernier échange");
  });

  it("ramène à l'accueil avec « Retour à l'accueil »", () => {
    render(<LegalPage />);

    expect(
      screen.getByRole("link", { name: "Retour à l'accueil" }),
    ).toHaveAttribute("href", "/");
  });

  it("permet d'aller directement au contenu principal avec le lien d'évitement", () => {
    render(<LegalPage />);

    const skipLink = screen.getByRole("link", { name: "Aller au contenu" });
    const main = screen.getByRole("main");

    expect(main).toHaveAttribute("id");
    expect(skipLink).toHaveAttribute("href", `#${main.id}`);
  });

  it("a son propre titre d'onglet et reste cachée aux moteurs de recherche", () => {
    expect(metadata.title).toMatch(/Mentions légales/);
    expect(metadata.robots).toMatchObject({ index: false });
  });

  it("déclare sa propre adresse officielle, pas celle de l'accueil", () => {
    expect(metadata.alternates?.canonical).toBe("/mentions-legales");
  });
});

describe("Infos à compléter", () => {
  const fields = [
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : nom et prénom]",
      value: filledInfo.name,
    },
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : adresse]",
      value: filledInfo.address,
    },
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : e-mail]",
      value: filledInfo.email,
    },
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : téléphone]",
      value: filledInfo.phone,
    },
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : numéro d'immatriculation]",
      value: filledInfo.registration,
    },
    {
      section: "Éditeur du site",
      placeholder: "[À compléter : numéro de TVA, si applicable]",
      value: filledInfo.vatNumber,
    },
    {
      section: "Directeur de la publication",
      placeholder: "[À compléter : nom et prénom]",
      value: filledInfo.name,
    },
    {
      section: "Confidentialité",
      placeholder: "[À compléter : service d'envoi du formulaire]",
      value: filledInfo.formService,
    },
    {
      section: "Confidentialité",
      placeholder: "[À compléter : durée de conservation]",
      value: filledInfo.retention,
    },
  ];

  it.each(fields)(
    "affiche « $placeholder » dans « $section » quand l'info manque",
    ({ section, placeholder }) => {
      render(<LegalPage />);

      expect(getSection(section)).toHaveTextContent(placeholder);
    },
  );

  it.each(fields)(
    "affiche « $value » dans « $section » quand l'info est remplie",
    ({ section, placeholder, value }) => {
      Object.assign(mocks.legalInfo, filledInfo);
      render(<LegalPage />);

      expect(getSection(section)).toHaveTextContent(value);
      expect(getSection(section)).not.toHaveTextContent(placeholder);
    },
  );

  it("précise le statut « EI » à côté du nom de l'éditeur", () => {
    Object.assign(mocks.legalInfo, filledInfo);
    render(<LegalPage />);

    expect(getSection("Éditeur du site")).toHaveTextContent(
      /Camille Exemple,? \(?EI\b/,
    );
  });

  it("rend l'e-mail et le téléphone de l'éditeur cliquables une fois remplis", () => {
    Object.assign(mocks.legalInfo, filledInfo);
    render(<LegalPage />);

    const section = within(getSection("Éditeur du site"));

    expect(
      section.getByRole("link", { name: filledInfo.email }),
    ).toHaveAttribute("href", "mailto:camille@example.com");
    expect(
      section.getByRole("link", { name: filledInfo.phone }),
    ).toHaveAttribute("href", "tel:0600000000");
  });
});

describe("Accessibilité de la page mentions légales", () => {
  it.each([
    { state: "infos manquantes", info: emptyInfo },
    { state: "infos remplies", info: filledInfo },
  ])("n'a aucune erreur détectée par axe, $state", async ({ info }) => {
    Object.assign(mocks.legalInfo, info);
    const { container } = render(<LegalPage />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});

describe("Navigation depuis la page mentions légales", () => {
  it("ramène aux sections de l'accueil depuis l'en-tête", () => {
    render(<LegalPage />);

    const header = within(screen.getByRole("banner"));

    for (const { name, href } of [
      { name: /^Mathéo/, href: "/#accueil" },
      { name: "Services", href: "/#services" },
      { name: "Me contacter", href: "/#contact" },
    ]) {
      expect(header.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("affiche le pied de page, dont « Confidentialité » vise une section de la page", () => {
    render(<LegalPage />);

    const footer = within(screen.getByRole("contentinfo"));
    const link = footer.getByRole("link", { name: "Confidentialité" });

    expect(link).toHaveAttribute(
      "href",
      `/mentions-legales#${getSection("Confidentialité").id}`,
    );
  });
});
