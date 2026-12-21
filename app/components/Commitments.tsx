import Container from "./Container";

const commitments = [
  { highlight: "24\u00a0h", text: "pour vous répondre, toujours" },
  { highlight: "1", text: "seul interlocuteur, du début à la fin" },
  { highlight: "Fixé ensemble", text: "le délai pour chaque modification" },
];

export default function Commitments() {
  return (
    <section aria-label="Mes engagements" className="bg-ink">
      <Container className="py-10">
        <ul className="grid gap-8 lg:grid-cols-3">
          {commitments.map(({ highlight, text }) => (
            <li key={highlight}>
              <p className="font-display text-[40px] font-bold text-accent-on-ink">
                {highlight}
              </p>
              <p className="text-on-ink">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
