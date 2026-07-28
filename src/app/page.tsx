import About from "@/components/sections/About";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Featured from "@/components/sections/Featured";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Leadership from "@/components/sections/Leadership";
import Skills from "@/components/sections/Skills";
import Terminal from "@/components/sections/Terminal";

/**
 * One page, one arc:
 * who I am → what I build → what I've achieved → how I build → let's connect.
 */
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Terminal />
        <About />
        <Experience />
        <Featured />
        <Achievements />
        <Skills />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
