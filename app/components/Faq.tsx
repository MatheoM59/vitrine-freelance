import { faq } from "@/app/data/faq";
import Container from "./Container";
import FaqItem from "./FaqItem";

export default function Faq() {
  return (
    <section id="questions" aria-labelledby="questions-titre">
      <Container className="py-16 lg:py-22">
        {/* Colonne plus étroite que les autres sections, comme sur la maquette :
            les réponses se lisent mieux en lignes courtes. */}
        <div className="mx-auto flex max-w-[772px] flex-col gap-7">
          <h2
            id="questions-titre"
            className="text-3xl leading-[1.15] font-bold sm:text-[40px]"
          >
            Vos questions
          </h2>

          <div>
            {faq.map(({ question, answer }) => (
              <FaqItem key={question} question={question} answer={answer} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
