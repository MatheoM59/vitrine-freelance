import Header from "./components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main
        id="contenu"
        className="flex flex-1 items-center justify-center p-6"
      >
        <h1 className="text-3xl font-semibold">Site en construction</h1>
      </main>
    </>
  );
}
