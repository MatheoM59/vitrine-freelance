import type { Metadata } from "next";
import About from "./components/About";
import Commitments from "./components/Commitments";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Steps from "./components/Steps";
import StructuredData from "./components/StructuredData";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main id="contenu" className="flex-1">
        <Hero />
        <Commitments />
        <Services />
        <Projects />
        <Steps />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
