export type FaqEntry = {
  question: string;
  answer: string;
};

/** Dans l'ordre d'affichage. */
export const faq: readonly FaqEntry[] = [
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
