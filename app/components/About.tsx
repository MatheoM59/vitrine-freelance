import { legalInfo } from "@/app/data/legal";
import Container from "./Container";
import LegalValue from "./LegalValue";

export default function About() {
  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-titre"
      className="border-y border-border bg-surface"
    >
      <Container className="grid items-start gap-x-16 gap-y-6 py-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:py-22">
        <div className="flex flex-col gap-3">
          <p className="text-[15px] font-semibold text-accent">Qui suis-je</p>
          <h2
            id="a-propos-titre"
            className="text-3xl leading-[1.15] font-bold sm:text-[40px]"
          >
            Un développeur du coin, qui décroche.
          </h2>
        </div>

        <div className="flex flex-col gap-4 text-lg text-muted">
          <p>
            {
              "Je m'appelle Mathéo, développeur web à Lille. Je crée des sites et des applications, et je les fais pour des gens que je peux rencontrer."
            }
          </p>
          <p>
            {
              "Je démarre, alors chaque client compte. Vous avez mon numéro, vous me parlez directement, et je prends le temps de comprendre votre métier."
            }
          </p>
          <p className="font-semibold">
            <LegalValue
              value={legalInfo.phone}
              label="téléphone"
              linkPrefix="tel:"
            />
          </p>
        </div>
      </Container>
    </section>
  );
}
