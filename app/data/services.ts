export type ServiceIconName = "screen" | "search" | "bag" | "shield";

export type Service = {
  title: string;
  text: string;
  /** Nom du dessin affiché par ServiceIcon. */
  icon: ServiceIconName;
};

export const services: readonly Service[] = [
  {
    title: "Un site à votre image",
    text: "Vos couleurs, vos photos, vos horaires. Clair sur téléphone comme sur ordinateur.",
    icon: "screen",
  },
  {
    title: "Trouvé sur Google",
    text: "Votre site est pensé pour être bien référencé localement.",
    icon: "search",
  },
  {
    title: "Commandes et réservations",
    text: "Vos clients commandent ou réservent depuis votre site, sans passer par Messenger.",
    icon: "bag",
  },
  {
    title: "Je m'occupe du reste",
    text: "Hébergement, sécurité, mises à jour. Vous m'envoyez le changement, je le fais.",
    icon: "shield",
  },
];
