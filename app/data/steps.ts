export type Step = {
  title: string;
  text: string;
};

/** Dans l'ordre d'affichage : le numéro de chaque étape vient de sa position. */
export const steps: readonly Step[] = [
  {
    title: "On discute",
    text: "Chez vous, en boutique ou par message. Vous me parlez de votre activité.",
  },
  {
    title: "Je vous montre une maquette",
    text: "Vous voyez votre futur site avant de vous engager.",
  },
  {
    title: "Je le construis",
    text: "Avec vos textes et vos photos. On ajuste ensemble jusqu'à ce qu'il vous plaise.",
  },
  {
    title: "Il vit, je le suis",
    text: "En ligne à votre nom. Un changement ? On fixe le délai ensemble, et c'est fait.",
  },
];
