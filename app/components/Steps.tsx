import { steps } from "@/app/data/steps";
import Container from "./Container";

export default function Steps() {
  return (
    <section id="methode" aria-labelledby="methode-titre">
      <Container className="flex flex-col gap-10 py-16 lg:py-22">
        <div className="flex max-w-[680px] flex-col gap-3">
          <p className="text-[15px] font-semibold text-accent">
            Comment ça marche
          </p>
          <h2
            id="methode-titre"
            className="text-3xl leading-[1.15] font-bold sm:text-[40px]"
          >
            Quatre étapes, et vous n&apos;avez rien de technique à faire.
          </h2>
        </div>

        <ol className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex flex-col gap-2">
              {/* Tailwind retire les numéros de la liste : celui-ci les
                  remplace, il doit donc rester lu par les lecteurs d'écran. */}
              <span className="font-display text-[32px] font-bold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
