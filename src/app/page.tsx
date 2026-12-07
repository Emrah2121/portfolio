import Nav from "@/components/Nav";
import { Contact, Experience, Footer, Hero, Services, Stack, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Services />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
