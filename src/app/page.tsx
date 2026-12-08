import Nav from "@/components/Nav";
import KeyScene from "@/components/KeyScene";
import { Cubes, RevealObserver, ScrollTop } from "@/components/Effects";
import { About, Contact, Experience, Hero, Marquees, Skills, Work } from "@/components/Retro";

export default function Home() {
  return (
    <>
      <Cubes />
      <KeyScene />
      <Nav />
      <main>
        <Hero />
        <Marquees />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <ScrollTop />
      <RevealObserver />
    </>
  );
}
