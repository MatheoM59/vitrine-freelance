export type NavLink = {
  label: string;
  /** Ancre de la section sur la page d'accueil, par exemple « #services ». */
  href: `#${string}`;
};

export const sectionLinks: readonly NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Comment ça marche", href: "#methode" },
  { label: "Questions", href: "#questions" },
];

export const contactLink: NavLink = { label: "Me contacter", href: "#contact" };
