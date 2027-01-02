import type { Metadata } from "next";
import type { JSX } from "react";
import PageFrame from "@components/layout/PageFrame";
import About from "@components/sections/About";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("About", "/about", "Ruchita Potamsetti writes software, paints, and follows crime shows to the last clue.");

export default function AboutPage(): JSX.Element {
  return (
    <PageFrame current="/about">
      <About />
    </PageFrame>
  );
}
