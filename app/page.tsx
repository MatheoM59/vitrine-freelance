import Commitments from "./components/Commitments";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu" className="flex-1">
        <Hero />
        <Commitments />
        <Services />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
