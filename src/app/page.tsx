import KeyScene from "@/components/KeyScene";
import Engine from "@/components/Engine";
import Chat from "@/components/Chat";
import { About, Bands, Boot, Contact, Education, Experience, Footer, Hero, Nav, Skills, Work } from "@/components/Site";

export default function Home() {
  return (
    <>
      <div className="bg-grid" aria-hidden />
      <Boot />
      <KeyScene />
      <Nav />
      <main>
        <Hero />
        <Bands />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Chat />
      <Engine />
    </>
  );
}
