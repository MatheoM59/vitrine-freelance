export type Project = {
  title: string;
  /** Ce que le site permet aux clients du commerce, en une phrase. */
  text: string;
  /** Capture du site, rangée dans `public/`. `null` = « Aperçu à venir ». */
  image: { src: `/${string}`; alt: string } | null;
  /** `true` = commerce fictif : la carte affiche « Projet de démonstration ». */
  isDemo: boolean;
};

export const projects: readonly Project[] = [
  {
    title: "Restaurant · commande en ligne",
    text: "Les clients choisissent leurs plats et leur heure de retrait, sans téléphoner.",
    image: null,
    isDemo: true,
  },
  {
    title: "Salon de coiffure · prise de rendez-vous",
    text: "Les clients réservent leur créneau en ligne, même quand le salon est fermé.",
    image: null,
    isDemo: true,
  },
];
