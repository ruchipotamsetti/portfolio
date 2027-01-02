import type { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { UMAMI_WEBSITE_ID } from "@/lib/analytics";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/* Handwriting for the name, the menu and page titles. Its capital I reads as an S,
   so headings that start with I stay in the reading font. */
const scriptFont = localFont({ src: "../fonts/la-belle-aurore.woff2", display: "swap", variable: "--font-script" });

/* Everything you read. */
const readingFont = localFont({
  src: "../fonts/ysabeau-office.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-reading",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
  ...pageMetadata(
    null,
    "/",
    "I am a software engineer who builds products that make my life easier, and eventually yours. Open to full-time software engineering roles.",
  ),
};

/** Fonts, theme and visit counting for every page. */
export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${scriptFont.variable} ${readingFont.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        {/* Sets day or night before the page paints, so the wrong one never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Analytics />
        {/* Click and campaign tracking, only once an Umami site ID is configured.
            data-domains keeps local and preview visits out of the numbers. */}
        {UMAMI_WEBSITE_ID ? (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={UMAMI_WEBSITE_ID}
            data-domains="ruchitapotamsetti.vercel.app"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
