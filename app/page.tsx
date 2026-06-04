import Hero from "@/components/sections/Hero";
import BentoGallery from "@/components/sections/BentoGallery";
import About from "@/components/sections/About";
import VelocityMarquee from "@/components/ui/velocity-marquee";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Page() {
  return (
    <main className="min-h-screen bg-transparent">
      <Hero />
      <BentoGallery />
      <About />
      <VelocityMarquee text="FULL STACK DEVELOPER • SYSTEM ARCHITECT • OPEN SOURCE" />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </main>
  );
}
