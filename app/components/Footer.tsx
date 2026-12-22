import Link from "next/link";
import Container from "./Container";

const legalLinks = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/mentions-legales#confidentialite" },
];

export default function Footer() {
  return (
    <footer className="text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
        <p>
          Mathéo · création de sites web pour commerces et artisans à Lille et
          dans la métropole lilloise
        </p>
        <ul className="flex flex-wrap gap-x-5">
          {legalLinks.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="inline-flex min-h-11 items-center">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
