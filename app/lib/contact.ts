// Règles du formulaire de contact, partagées par le navigateur (ContactForm) et
// par la fonction Cloudflare qui envoie le message (functions/api/contact.ts).

export const contactFields = [
  "name",
  "email",
  "activity",
  "city",
  "message",
] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactMessage = Record<ContactField, string>;

/** Champ piège : invisible pour les visiteurs, seul un robot le remplit. */
export const TRAP_FIELD = "subject";

export const maxLengths: Record<ContactField, number> = {
  name: 100,
  // Longueur maximale d'une adresse e-mail.
  email: 254,
  activity: 100,
  city: 100,
  message: 5000,
};

// Volontairement simple : repère les oublis (« @ », « .fr »), sans prétendre
// vérifier que l'adresse existe.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Renvoie le message d'erreur du champ, ou `undefined` s'il est bien rempli. */
export function getError(
  field: ContactField,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  if (value.length > maxLengths[field]) {
    return field === "message"
      ? "Votre message est trop long : 5 000 caractères au maximum."
      : `Raccourcissez ce texte : ${maxLengths[field]} caractères au maximum.`;
  }

  switch (field) {
    case "name":
      return value ? undefined : "Indiquez votre nom.";
    case "email":
      if (!value) return "Indiquez votre e-mail.";
      return EMAIL_PATTERN.test(value)
        ? undefined
        : "Vérifiez votre e-mail, par exemple nom@exemple.fr.";
    case "message":
      return value ? undefined : "Écrivez votre message.";
    case "activity":
    case "city":
      return undefined;
  }
}
