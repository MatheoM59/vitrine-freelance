import Image from "next/image";
import { contactLink, projectsLink } from "@/app/data/navigation";
import Container from "./Container";

const commitments = [
  "Réponse sous 24 h",
  "Un seul interlocuteur",
  "Sans jargon",
];

export default function Hero() {
  return (
    <section id="accueil" aria-labelledby="accueil-titre">
      <Container className="grid items-center gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:py-18">
        <div className="flex flex-col gap-6">
          <p className="text-[15px] font-semibold tracking-[0.06em] text-accent uppercase">
            Création de sites web · Lille et métropole lilloise
          </p>
          <h1
            id="accueil-titre"
            className="text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-[56px]"
          >
            {
              "Un site qui travaille pour vous. Un développeur toujours à votre écoute."
            }
          </h1>
          <p className="max-w-[560px] text-xl text-muted">
            {
              "Je crée le site de votre commerce, je le mets en ligne et je le fais évoluer avec vous. Une question, un changement ? Vous m'écrivez, je vous réponds sous 24\u00a0h."
            }
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={contactLink.href}
              className="inline-flex min-h-12 items-center rounded-[10px] bg-accent px-6 font-semibold text-white no-underline hover:bg-accent-hover hover:text-white"
            >
              Parler de mon projet
            </a>
            <a
              href={projectsLink.href}
              className="inline-flex min-h-12 items-center rounded-[10px] border border-border-strong bg-surface px-6 font-semibold text-foreground no-underline hover:border-accent hover:text-accent"
            >
              Voir mes réalisations
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-medium text-subtle">
            {commitments.map((commitment) => (
              <li key={commitment}>
                <span aria-hidden="true">✓ </span>
                {commitment}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative w-full max-w-[340px]">
          <Image
            src="/matheo.jpg"
            alt="Mathéo, développeur web à Lille"
            width={630}
            height={787}
            loading="eager"
            className="h-auto w-full rounded-3xl"
          />
          <div className="absolute bottom-7 -left-4 rounded-[14px] border border-border bg-surface px-4.5 py-3.5 shadow-[0_8px_24px_rgba(16,24,40,0.1)]">
            <p className="text-[13px] text-muted">Votre message</p>
            <p className="font-semibold">Réponse sous 24 h</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
