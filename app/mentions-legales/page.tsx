import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Container from "@/app/components/Container";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import { host, legalInfo } from "@/app/data/legal";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité | Mathéo, développeur web",
  description:
    "Éditeur, hébergeur et protection des données du site de Mathéo, développeur web à Lille.",
  // À retirer avant la mise en ligne (T16), une fois app/data/legal.ts rempli.
  robots: { index: false },
};

type InfoProps = {
  value: string | null;
  /** Ce qu'il reste à compléter tant que `value` est vide. */
  label: string;
  /** Début du lien quand l'info est cliquable. */
  linkPrefix?: "mailto:" | "tel:";
};

/** Affiche une info légale, ou un emplacement bien visible si elle manque. */
function Info({ value, label, linkPrefix }: InfoProps) {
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

type LegalSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

function LegalSection({ id, title, children }: LegalSectionProps) {
  const titleId = `${id}-titre`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-7 text-muted"
    >
      <h2 id={titleId} className="text-2xl font-bold text-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

type DetailsProps = {
  items: readonly { term: string; detail: ReactNode }[];
};

function Details({ items }: DetailsProps) {
  return (
    <dl className="flex flex-col gap-3">
      {items.map(({ term, detail }) => (
        <div key={term} className="sm:grid sm:grid-cols-[180px_1fr] sm:gap-4">
          <dt className="font-semibold text-subtle">{term}</dt>
          <dd className="min-w-0 break-words">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function LegalPage() {
  const name = <Info value={legalInfo.name} label="nom et prénom" />;
  const email = (
    <Info value={legalInfo.email} label="e-mail" linkPrefix="mailto:" />
  );

  return (
    <>
      <Header homePath="/" />
      <main id="contenu" className="flex-1">
        <Container className="flex flex-col gap-10 py-12 lg:py-18">
          <div className="flex flex-col items-start gap-6">
            <Link href="/" className="font-semibold">
              {"Retour à l'accueil"}
            </Link>
            <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-[56px]">
              Mentions légales et confidentialité
            </h1>
          </div>

          <div className="flex max-w-[820px] flex-col gap-5">
            <LegalSection id="editeur" title="Éditeur du site">
              <Details
                items={[
                  {
                    term: "Nom",
                    detail: <>{name}, EI (entrepreneur individuel)</>,
                  },
                  {
                    term: "Adresse",
                    detail: <Info value={legalInfo.address} label="adresse" />,
                  },
                  { term: "E-mail", detail: email },
                  {
                    term: "Téléphone",
                    detail: (
                      <Info
                        value={legalInfo.phone}
                        label="téléphone"
                        linkPrefix="tel:"
                      />
                    ),
                  },
                  {
                    term: "Immatriculation",
                    detail: (
                      <Info
                        value={legalInfo.registration}
                        label="numéro d'immatriculation"
                      />
                    ),
                  },
                  {
                    term: "TVA",
                    detail: (
                      <Info
                        value={legalInfo.vatNumber}
                        label="numéro de TVA, si applicable"
                      />
                    ),
                  },
                ]}
              />
            </LegalSection>

            <LegalSection id="directeur" title="Directeur de la publication">
              <p>{name}</p>
            </LegalSection>

            <LegalSection id="hebergeur" title="Hébergeur">
              <Details
                items={[
                  { term: "Nom", detail: host.name },
                  { term: "Adresse", detail: host.address },
                  { term: "Téléphone", detail: host.phone },
                ]}
              />
            </LegalSection>

            <LegalSection
              id="propriete-intellectuelle"
              title="Propriété intellectuelle"
            >
              <p>
                {
                  "Les textes, les photos et le design de ce site appartiennent à son éditeur, sauf mention contraire. Merci de demander son accord avant de les réutiliser."
                }
              </p>
            </LegalSection>

            <LegalSection id="confidentialite" title="Confidentialité">
              <p>
                {
                  "Quand vous utilisez le formulaire de contact, l'éditeur du site est responsable des données que vous lui envoyez."
                }
              </p>
              <Details
                items={[
                  {
                    term: "Données",
                    detail:
                      "Votre nom, votre e-mail, votre activité, votre ville et votre message. Les champs obligatoires sont signalés dans le formulaire : sans eux, votre demande ne peut pas être traitée.",
                  },
                  {
                    term: "Utilisation",
                    detail:
                      "Vous répondre et préparer votre projet. Vos données ne sont ni vendues, ni utilisées pour de la publicité.",
                  },
                  {
                    term: "Base légale",
                    detail:
                      "Les échanges avant un éventuel contrat, à votre demande (article 6.1.b du RGPD).",
                  },
                  {
                    term: "Destinataires",
                    detail: (
                      <>
                        {"L'éditeur du site et son prestataire d'envoi : "}
                        <Info
                          value={legalInfo.formService}
                          label="service d'envoi du formulaire"
                        />
                      </>
                    ),
                  },
                  {
                    term: "Conservation",
                    detail: (
                      <Info
                        value={legalInfo.retention}
                        label="durée de conservation"
                      />
                    ),
                  },
                ]}
              />
              <p>
                {
                  "Vous pouvez demander à consulter, corriger, effacer ou récupérer vos données, ou en limiter l'utilisation. Écrivez à : "
                }
                {email}
              </p>
              <p>
                {
                  "Si la réponse ne vous convient pas, vous pouvez adresser une "
                }
                <a
                  href="https://www.cnil.fr/fr/adresser-une-plainte"
                  className="underline"
                >
                  plainte à la CNIL
                </a>
                .
              </p>
              <p>
                {
                  "Pour afficher et protéger le site, l'hébergeur traite aussi des données techniques, comme votre adresse IP. Elles peuvent être transférées aux États-Unis."
                }
              </p>
            </LegalSection>

            <LegalSection id="cookies" title="Cookies">
              <p>
                {
                  "Ce site n'utilise ni cookie, ni outil de mesure d'audience, ni publicité."
                }
              </p>
            </LegalSection>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
