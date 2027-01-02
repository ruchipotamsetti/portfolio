import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { JSX } from "react";
import CaseStudyArticle from "@components/case-study/CaseStudyArticle";
import PageFrame from "@components/layout/PageFrame";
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
  const title = `${study.title} | Ruchita Potamsetti`;
  const url = `/projects/${study.slug}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Ruchita Potamsetti",
      title,
      description: study.summary,
      images: [{ url: study.shareImage, width: 1200, height: 630, alt: `${study.title}: ${study.area}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: study.summary,
      images: [study.shareImage],
    },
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

  return (
    <PageFrame current="/projects">
      <CaseStudyArticle study={study} next={next.slug === study.slug ? undefined : next} />
    </PageFrame>
  );
}
