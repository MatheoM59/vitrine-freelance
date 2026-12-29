import type { Metadata } from "next";
import Link from "next/link";
import Container from "./components/Container";
import Footer from "./components/Footer";
import Header from "./components/Header";

// Next.js ajoute lui-même le noindex aux pages 404.
export const metadata: Metadata = {
  title: "Page introuvable | Mathéo, développeur web",
};

export default function NotFound() {
  return (
    <>
      <Header homePath="/" />
      <main id="contenu" className="flex-1">
        <Container className="flex flex-col items-start gap-6 py-12 lg:py-18">
          <p className="text-[15px] font-semibold tracking-[0.06em] text-accent uppercase">
            Erreur 404
          </p>
          <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.02em] sm:text-[56px]">
            {"Cette page n'existe pas."}
          </h1>
          <p className="max-w-[560px] text-xl text-muted">
            {
              "L'adresse contient peut-être une erreur, ou la page a été déplacée."
            }
          </p>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-[10px] bg-accent px-6 font-semibold text-white no-underline hover:bg-accent-hover hover:text-white"
          >
            {"Retour à l'accueil"}
          </Link>
        </Container>
      </main>
      <Footer />
    </>
  );
}
