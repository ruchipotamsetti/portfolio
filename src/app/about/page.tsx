import type { Metadata } from "next";
import type { JSX } from "react";
import PageFrame from "@components/layout/PageFrame";
import About from "@components/sections/About";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("About", "/about", "Ruchita Potamsetti is a software engineer and the Technical Lead at Intersect Healthcare Systems. How she got here, and how she works.");

export default function AboutPage(): JSX.Element {
  return (
    <PageFrame current="/about">
      <About />
    </PageFrame>
  );
}
