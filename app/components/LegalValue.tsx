type LegalValueProps = {
  value: string | null;
  /** Ce qu'il reste à compléter tant que `value` est vide. */
  label: string;
  /** Début du lien quand l'info est cliquable. */
  linkPrefix?: "mailto:" | "tel:";
};

/** Affiche une info légale, ou un emplacement bien visible si elle manque. */
export default function LegalValue({
  value,
  label,
  linkPrefix,
}: LegalValueProps) {
  if (value === null) {
    return (
      <span className="rounded bg-accent-soft px-1.5 py-0.5 font-medium text-foreground">
        [À compléter : {label}]
      </span>
    );
  }
  if (linkPrefix) {
    return (
      <a href={linkPrefix + value.replace(/\s/g, "")} className="underline">
        {value}
      </a>
    );
  }
  return value;
}
