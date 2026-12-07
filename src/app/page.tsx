import Nav from "@/components/Nav";
import { Backdrop, RevealObserver, ScrollTop } from "@/components/Effects";
import { About, CallToAction, Experience, Footer, Hero, Process, Services, Stack, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Backdrop />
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
      <ScrollTop />
      <RevealObserver />
    </>
  );
}
