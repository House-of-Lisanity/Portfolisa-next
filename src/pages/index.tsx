import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";

export default function HomePage() {
  return (
    <main className="container-default">
      <section id="hero" className="hero">
        <Hero />
      </section>

      <section id="about" className="about">
        <About />
      </section>

      <section id="projects" className="projects">
        <Projects />
      </section>

      <section id="skills" className="skills">
        <Skills />
      </section>

      <section id="contact" className="contact">
        <Contact />
      </section>
    </main>
  );
}
