import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Starfield from "@/components/Starfield";
import { About, Contact, Experience, Footer, Services, Toolkit, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <About />
        <Toolkit />
        <Services />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
