import type { Metadata } from "next";
import type { JSX } from "react";
import PageFrame from "@components/layout/PageFrame";
import Experience from "@components/sections/Experience";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("Experience", "/experience", "Where Ruchita Potamsetti has worked and what she built there.");

export default function ExperiencePage(): JSX.Element {
  return (
    <PageFrame current="/experience">
      <Experience />
    </PageFrame>
  );
}
