import type { JSX } from "react";
import About from "@components/sections/About";
import Contact from "@components/sections/Contact";
import Experience from "@components/sections/Experience";
import Hero from "@components/sections/Hero";
import Projects from "@components/sections/Projects";
import Skills from "@components/sections/Skills";

/**
 * HomePage lists the sections in reading order. No scroll effects: the page
 * scrolls the way any other page does.
 */
export default function HomePage(): JSX.Element {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}
