/** `null` = info pas encore connue : la page affiche « [À compléter : …] ». */
export type LegalInfo = {
  /** Nom et prénom. La page ajoute elle-même la mention « EI ». */
  name: string | null;
  address: string | null;
  email: string | null;
  phone: string | null;
  /** Par exemple « RNE 123 456 789 ». */
  registration: string | null;
  /** Numéro de TVA, ou « TVA non applicable, article 293 B du CGI ». */
  vatNumber: string | null;
  /** Service qui envoie les messages du formulaire, choisi en T12. */
  formService: string | null;
  /** Durée de conservation des messages reçus, par exemple « 12 mois ». */
  retention: string | null;
};

export const legalInfo: LegalInfo = {
  name: null,
  address: null,
  email: null,
  phone: "06 67 75 71 03",
  registration: null,
  vatNumber: null,
  formService: "Resend",
  retention: "3 ans après notre dernier échange",
};

/** Coordonnées relevées sur https://www.cloudflare.com/website-terms/ */
export const host = {
  name: "Cloudflare, Inc.",
  address: "101 Townsend St, San Francisco, CA 94107, États-Unis",
  phone: "+1 (650) 319-8930",
};
