import type { Metadata } from "next";
import type { JSX } from "react";
import PageFrame from "@components/layout/PageFrame";
import Projects from "@components/sections/Projects";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("Projects", "/projects", "Year End Notes, JobYoink, StreamRank and other things Ruchita Potamsetti has built.");

export default function ProjectsPage(): JSX.Element {
  return (
    <PageFrame current="/projects">
      <Projects />
    </PageFrame>
  );
}
