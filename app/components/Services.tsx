import { services } from "@/app/data/services";
import Container from "./Container";
import ServiceIcon from "./ServiceIcon";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-titre">
      <Container className="flex flex-col gap-10 py-16 lg:py-22">
        <div className="flex max-w-[680px] flex-col gap-3">
          <p className="text-[15px] font-semibold text-accent">
            Ce que je fais pour vous
          </p>
          <h2
            id="services-titre"
            className="text-3xl leading-[1.15] font-bold sm:text-[40px]"
          >
            Plus de clients, moins de soucis.
          </h2>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, text, icon }) => (
            <li
              key={title}
              className="flex flex-col gap-2.5 rounded-2xl border border-border bg-surface p-7"
            >
              <ServiceIcon name={icon} />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
