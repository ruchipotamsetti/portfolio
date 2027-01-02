import type { Metadata } from "next";

export const SITE_URL = "https://ruchitapotamsetti.vercel.app";
export const SITE_NAME = "Ruchita Potamsetti";

const SHARE_IMAGE = {
  url: "/og/home.png",
  width: 1200,
  height: 630,
  alt: "Ruchita Potamsetti, beside a painted pond of pink water lilies",
};

/** Title, description and link preview for one page. */
export function pageMetadata(title: string | null, path: string, description: string): Metadata {
  const full = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Software Engineer`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: SITE_NAME, title: full, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: full, description, images: [SHARE_IMAGE.url] },
  };
}
