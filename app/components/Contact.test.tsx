import { render, screen, within } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Contact from "./Contact";

const title = "Parlons de votre commerce.";

const errors = {
  name: "Indiquez votre nom.",
  emailMissing: "Indiquez votre e-mail.",
  emailInvalid: "Vérifiez votre e-mail, par exemple nom@exemple.fr.",
  message: "Écrivez votre message.",
};

const pendingMessage =
  "L'envoi en ligne n'est pas encore disponible. Appelez-moi au 06 67 75 71 03.";

function getField(name: string) {
  return screen.getByRole<HTMLInputElement | HTMLTextAreaElement>("textbox", {
    name,
  });
}

const getName = () => getField("Votre nom");
const getEmail = () => getField("Votre e-mail");
const getActivity = () => getField("Votre activité");
const getCity = () => getField("Votre ville");
const getMessage = () => getField("Votre message");
const getSubmit = () =>
  screen.getByRole("button", { name: "Envoyer mon message" });

async function fillRequiredFields(user: UserEvent) {
  await user.type(getName(), "Marie Dupont");
  await user.type(getEmail(), "marie@exemple.fr");
  await user.type(getMessage(), "Je voudrais un site pour ma boulangerie.");
}

// On lit aria-invalid plutôt que toBeInvalid() : ce dernier compte aussi la
// validation du navigateur, qui juge un champ obligatoire vide « invalide »
// avant même l'envoi.
function expectNoError() {
  for (const field of screen.getAllByRole("textbox")) {
    expect(field).not.toHaveAttribute("aria-invalid", "true");
  }
  for (const error of Object.values(errors)) {
    expect(screen.queryByText(error)).not.toBeInTheDocument();
  }
}

describe("Section contact", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<Contact />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
  });

  it("est la section « contact », celle où mènent les boutons du site", () => {
    render(<Contact />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "contact",
    );
  });

  it("rappelle la réponse sous 24 h et propose d'appeler", () => {
    render(<Contact />);

    expect(
      screen.getByText("Quelques lignes suffisent. Je vous réponds sous 24 h."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "06 67 75 71 03" }),
    ).toHaveAttribute("href", "tel:0667757103");
  });
});

describe("Champs du formulaire", () => {
  it("annonce le nom, l'e-mail et le message comme obligatoires", () => {
    render(<Contact />);

    expect(getName()).toBeRequired();
    expect(getEmail()).toBeRequired();
    expect(getMessage()).toBeRequired();
  });

  it("laisse l'activité et la ville facultatives", () => {
    render(<Contact />);

    expect(getActivity()).not.toBeRequired();
    expect(getCity()).not.toBeRequired();
  });

  it("marque d'un astérisque les champs obligatoires, et eux seuls", () => {
    render(<Contact />);

    // L'astérisque se voit mais ne fait pas partie du nom lu à voix haute : les
    // lecteurs d'écran annoncent déjà « obligatoire ».
    expect(getName().labels?.[0]).toHaveTextContent(/^Votre nom \*$/);
    expect(getEmail().labels?.[0]).toHaveTextContent(/^Votre e-mail \*$/);
    expect(getMessage().labels?.[0]).toHaveTextContent(/^Votre message \*$/);
    expect(getActivity().labels?.[0]).toHaveTextContent(/^Votre activité$/);
    expect(getCity().labels?.[0]).toHaveTextContent(/^Votre ville$/);
  });

  it("explique l'astérisque", () => {
    render(<Contact />);

    expect(screen.getByText("* Champ obligatoire")).toBeInTheDocument();
  });

  it("aide le navigateur à préremplir le nom et l'e-mail", () => {
    render(<Contact />);

    expect(getName()).toHaveAttribute("autocomplete", "name");
    expect(getEmail()).toHaveAttribute("autocomplete", "email");
    // Affiche le clavier avec « @ » sur téléphone.
    expect(getEmail()).toHaveAttribute("type", "email");
  });

  it("n'affiche ni erreur ni message d'attente au départ", () => {
    render(<Contact />);

    expectNoError();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});

describe("Messages d'erreur", () => {
  it("affiche une erreur sur chaque champ obligatoire quand l'envoi est vide", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(getSubmit());

    expect(getName()).toHaveAttribute("aria-invalid", "true");
    expect(getName()).toHaveAccessibleDescription(errors.name);
    expect(getEmail()).toHaveAttribute("aria-invalid", "true");
    expect(getEmail()).toHaveAccessibleDescription(errors.emailMissing);
    expect(getMessage()).toHaveAttribute("aria-invalid", "true");
    expect(getMessage()).toHaveAccessibleDescription(errors.message);

    expect(getActivity()).not.toHaveAttribute("aria-invalid", "true");
    expect(getCity()).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("compte des espaces seuls comme un champ vide", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.type(getName(), "   ");
    await user.type(getEmail(), "marie@exemple.fr");
    await user.type(getMessage(), "   ");

    await user.click(getSubmit());

    expect(getName()).toHaveAccessibleDescription(errors.name);
    expect(getMessage()).toHaveAccessibleDescription(errors.message);
    expect(getEmail()).not.toHaveAttribute("aria-invalid", "true");
  });

  it.each(["marie", "marie@", "@exemple.fr", "marie@exemple"])(
    "demande de vérifier l'e-mail « %s »",
    async (email) => {
      const user = userEvent.setup();
      render(<Contact />);
      await user.type(getName(), "Marie Dupont");
      await user.type(getEmail(), email);
      await user.type(getMessage(), "Bonjour");

      await user.click(getSubmit());

      expect(getEmail()).toHaveAttribute("aria-invalid", "true");
      expect(getEmail()).toHaveAccessibleDescription(errors.emailInvalid);
      expect(getEmail()).toHaveFocus();
    },
  );

  it("place le curseur sur le premier champ à corriger", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(getSubmit());
    expect(getName()).toHaveFocus();

    await user.type(getName(), "Marie Dupont");
    await user.click(getSubmit());
    expect(getEmail()).toHaveFocus();

    await user.type(getEmail(), "marie@exemple.fr");
    await user.click(getSubmit());
    expect(getMessage()).toHaveFocus();
  });

  it("n'affiche pas d'erreur avant le premier envoi", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(getEmail(), "marie");
    await user.tab();

    expectNoError();
  });

  it("retire l'erreur d'un champ dès qu'il est corrigé, sans toucher aux autres", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.click(getSubmit());

    await user.type(getEmail(), "marie");
    expect(getEmail()).toHaveAccessibleDescription(errors.emailInvalid);

    await user.type(getEmail(), "@exemple.fr");
    expect(getEmail()).not.toHaveAttribute("aria-invalid", "true");
    expect(getEmail()).not.toHaveAccessibleDescription();

    expect(getName()).toHaveAccessibleDescription(errors.name);
    expect(getMessage()).toHaveAccessibleDescription(errors.message);
  });
});

describe("Formulaire bien rempli, avant le branchement de l'envoi (T12)", () => {
  it("dit que l'envoi n'est pas disponible et garde la saisie, sans les champs facultatifs", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await fillRequiredFields(user);

    await user.click(getSubmit());

    expectNoError();
    expect(screen.getByRole("status")).toHaveTextContent(pendingMessage);
    expect(getName()).toHaveValue("Marie Dupont");
    expect(getEmail()).toHaveValue("marie@exemple.fr");
    expect(getMessage()).toHaveValue(
      "Je voudrais un site pour ma boulangerie.",
    );
  });

  it("accepte aussi l'activité et la ville, et les garde", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await fillRequiredFields(user);
    await user.type(getActivity(), "Boulangerie");
    await user.type(getCity(), "Lille");

    await user.click(getSubmit());

    expectNoError();
    expect(screen.getByRole("status")).toHaveTextContent(pendingMessage);
    expect(getActivity()).toHaveValue("Boulangerie");
    expect(getCity()).toHaveValue("Lille");
  });

  it("retire le message d'attente si l'envoi suivant contient une erreur", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await fillRequiredFields(user);
    await user.click(getSubmit());

    await user.clear(getName());
    await user.click(getSubmit());

    expect(getName()).toHaveAccessibleDescription(errors.name);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});

describe("Formulaire au clavier", () => {
  it("se parcourt avec Tab dans l'ordre d'affichage", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    const stops = [
      screen.getByRole("link", { name: "06 67 75 71 03" }),
      getName(),
      getEmail(),
      getActivity(),
      getCity(),
      getMessage(),
      getSubmit(),
    ];

    for (const stop of stops) {
      await user.tab();
      expect(stop).toHaveFocus();
    }
  });

  it("s'envoie avec Entrée depuis un champ", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(getEmail(), "marie@exemple.fr{Enter}");

    expect(getName()).toHaveAccessibleDescription(errors.name);
    expect(getName()).toHaveFocus();
  });
});

describe("Accessibilité de la section contact", () => {
  it("n'a aucune erreur détectée par axe au départ", async () => {
    const { container } = render(<Contact />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });

  it("n'a aucune erreur détectée par axe avec les messages d'erreur", async () => {
    const user = userEvent.setup();
    const { container } = render(<Contact />);
    await user.click(getSubmit());

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });

  it("n'a aucune erreur détectée par axe avec le message d'attente", async () => {
    const user = userEvent.setup();
    const { container } = render(<Contact />);
    await fillRequiredFields(user);
    await user.click(getSubmit());

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
