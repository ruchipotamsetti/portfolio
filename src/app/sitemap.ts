import type { MetadataRoute } from "next";
import { caseStudies } from "@content/caseStudies";

const SITE_URL = "https://ruchitapotamsetti.vercel.app";

/** Lists the home page and every project write-up for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/projects/${study.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
