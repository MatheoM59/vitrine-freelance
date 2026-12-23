import { legalInfo } from "@/app/data/legal";
import ContactForm from "./ContactForm";
import Container from "./Container";
import LegalValue from "./LegalValue";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-titre"
      className="bg-ink text-white"
    >
      <Container className="grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:py-22">
        <div className="flex flex-col gap-4 text-lg text-on-ink">
          <h2
            id="contact-titre"
            className="text-3xl leading-[1.15] font-bold text-white sm:text-[40px]"
          >
            Parlons de votre commerce.
          </h2>
          <p>Quelques lignes suffisent. Je vous réponds sous 24 h.</p>
          {/* Le bleu habituel des liens serait illisible sur ce fond sombre. */}
          <p className="[&_a]:font-semibold [&_a]:text-accent-on-ink">
            {"Ou appelez-moi : "}
            <LegalValue
              value={legalInfo.phone}
              label="téléphone"
              linkPrefix="tel:"
            />
          </p>
        </div>

        <ContactForm />
      </Container>
    </section>
  );
}
