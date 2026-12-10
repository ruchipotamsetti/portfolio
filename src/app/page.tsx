import type { JSX } from "react";
import About from "@components/sections/About";
import Approach from "@components/sections/Approach";
import Contact from "@components/sections/Contact";
import Hero from "@components/sections/Hero";
import Projects from "@components/sections/Projects";
import Skills from "@components/sections/Skills";
import LazyBackgroundScene from "@components/three/LazyBackgroundScene";
import ScrollNarrative from "@components/layout/ScrollNarrative";

/**
 * HomePage composes the main portfolio sections in sequence.
 * ScrollNarrative wraps all sections and drives the master GSAP timeline
 * that controls the BackgroundScene energy arc across the full page.
 */
export default function HomePage(): JSX.Element {
  return (
    <>
      <LazyBackgroundScene />
      <ScrollNarrative>
        <Hero />
        <Projects />
        <About />
        <Approach />
        <Skills />
        <Contact />
      </ScrollNarrative>
    </>
  );
}
