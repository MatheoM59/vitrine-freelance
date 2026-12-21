import Commitments from "./components/Commitments";
import Header from "./components/Header";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu" className="flex-1">
        <Hero />
        <Commitments />
      </main>
    </>
  );
}
