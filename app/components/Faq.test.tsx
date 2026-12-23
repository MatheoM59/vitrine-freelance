import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import Faq from "./Faq";

const title = "Vos questions";

const faq = [
  {
    question: "Combien ça coûte ?",
    answer:
      "Ça dépend de votre commerce et de votre budget. Écrivez-moi : je vous réponds sous 24 h, et le devis est gratuit.",
  },
  {
    question: "Combien de temps pour une modification ?",
    answer:
      "Je vous réponds sous 24 h, et on fixe ensemble le délai selon ce que vous demandez.",
  },
  {
    question: "J'ai déjà un site, on repart de zéro ?",
    answer:
      "Non. Je récupère vos textes et vos photos, et l'ancien site reste en ligne jusqu'à ce que le nouveau soit prêt.",
  },
  {
    question: "Et si je veux arrêter ?",
    answer:
      "Vous arrêtez quand vous voulez. Le nom de domaine est à votre nom, et je vous remets les fichiers du site.",
  },
];

const [first, second] = faq;

function getQuestion(name: string) {
  return screen.getByRole("button", { name });
}

describe("Section questions", () => {
  it("est nommée par son titre de niveau 2", () => {
    render(<Faq />);

    const section = screen.getByRole("region", { name: title });

    expect(
      within(section).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument();
  });

  it("est la section « questions », celle où mène le menu", () => {
    render(<Faq />);

    expect(screen.getByRole("region", { name: title })).toHaveAttribute(
      "id",
      "questions",
    );
  });

  it("affiche les quatre questions dans l'ordre, chacune en titre de niveau 3", () => {
    render(<Faq />);

    const headings = screen.getAllByRole("heading", { level: 3 });

    expect(headings).toHaveLength(faq.length);
    faq.forEach(({ question }, index) => {
      expect(
        within(headings[index]).getByRole("button", { name: question }),
      ).toBeInTheDocument();
    });
  });

  it.each(faq)(
    "garde la réponse à « $question » dans la page, mais repliée au départ",
    ({ question, answer }) => {
      render(<Faq />);

      expect(getQuestion(question)).toHaveAttribute("aria-expanded", "false");
      // Présente dans le HTML pour Google, mais invisible pour le visiteur.
      expect(screen.getByText(answer)).not.toBeVisible();
    },
  );
});

describe("Ouverture et fermeture d'une question", () => {
  it.each(faq)(
    "ouvre puis referme « $question » au clic",
    async ({ question, answer }) => {
      const user = userEvent.setup();
      render(<Faq />);
      const button = getQuestion(question);

      await user.click(button);

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByText(answer)).toBeVisible();

      await user.click(button);

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(screen.getByText(answer)).not.toBeVisible();
    },
  );

  it("relie chaque question à sa propre réponse", () => {
    render(<Faq />);

    for (const { question, answer } of faq) {
      const panelId = getQuestion(question).getAttribute("aria-controls");

      expect(panelId).toBeTruthy();
      expect(document.getElementById(panelId!)).toHaveTextContent(answer);
    }
  });

  it("passe d'une question à l'autre avec Tab, dans l'ordre", async () => {
    const user = userEvent.setup();
    render(<Faq />);

    for (const { question } of faq) {
      await user.tab();
      expect(getQuestion(question)).toHaveFocus();
    }
  });

  it.each([
    { key: "Entrée", input: "{Enter}" },
    { key: "Espace", input: " " },
  ])(
    "s'ouvre et se referme avec la touche $key, sans perdre le curseur clavier",
    async ({ input }) => {
      const user = userEvent.setup();
      render(<Faq />);
      const button = getQuestion(first.question);
      await user.tab();

      await user.keyboard(input);

      expect(screen.getByText(first.answer)).toBeVisible();
      expect(button).toHaveFocus();

      await user.keyboard(input);

      expect(screen.getByText(first.answer)).not.toBeVisible();
      expect(button).toHaveFocus();
    },
  );

  it("laisse les autres réponses ouvertes", async () => {
    const user = userEvent.setup();
    render(<Faq />);

    await user.click(getQuestion(first.question));
    await user.click(getQuestion(second.question));

    expect(screen.getByText(first.answer)).toBeVisible();
    expect(screen.getByText(second.answer)).toBeVisible();
  });
});

describe("Accessibilité de la section questions", () => {
  it("n'a aucune erreur détectée par axe, questions fermées", async () => {
    const { container } = render(<Faq />);

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });

  it("n'a aucune erreur détectée par axe, questions ouvertes", async () => {
    const user = userEvent.setup();
    const { container } = render(<Faq />);
    for (const { question } of faq) {
      await user.click(getQuestion(question));
    }

    const { violations } = await axe.run(container);

    expect(violations).toEqual([]);
  });
});
