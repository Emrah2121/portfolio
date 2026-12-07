import Nav from "@/components/Nav";
import { About, CallToAction, Experience, Footer, Hero, Process, Services, Stack, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Process />
        <Work />
        <CallToAction />
        <Experience />
        <Services />
        <Stack />
      </main>
      <Footer />
    </>
  );
}
