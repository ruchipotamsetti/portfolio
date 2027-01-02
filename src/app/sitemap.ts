import type { MetadataRoute } from "next";
import { caseStudies } from "@content/caseStudies";
import { sections } from "@content/portfolio";
import { SITE_URL } from "@/lib/site";

/** Lists every page and project write-up for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...sections.map((section) => ({
      url: `${SITE_URL}${section.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/projects/${study.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
