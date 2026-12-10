import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import CaseStudyArticle from "@components/case-study/CaseStudyArticle";
import { caseStudies, getCaseStudy } from "@content/caseStudies";

interface ProjectPageProps {
  readonly params: Promise<{ slug: string }>;
}

/** Pre-render one page per write-up at build time. */
export function generateStaticParams(): Array<{ slug: string }> {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Ruchita Potamsetti`,
    description: study.summary,
  };
}

/**
 * ProjectPage renders the write-up for one project at /projects/[slug].
 */
export default async function ProjectPage({ params }: ProjectPageProps): Promise<JSX.Element> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return <CaseStudyArticle study={study} next={next.slug === study.slug ? undefined : next} />;
}
