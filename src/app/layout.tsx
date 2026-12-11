import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@components/layout/Header";
import Footer from "@components/layout/Footer";
import LazyCustomCursor from "@components/ui/LazyCustomCursor";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { UMAMI_WEBSITE_ID } from "@/lib/analytics";
import { THEME_INIT_SCRIPT } from "@components/ui/ThemeToggle";

/* Headings: a grotesque with some warmth and character. Body: a calm, readable sans. */
const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  variable: "--font-heading",
});

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const SITE_URL = "https://ruchitapotamsetti.vercel.app";
const SITE_TITLE = "Ruchita Potamsetti | Software Engineer";
const SITE_DESCRIPTION =
  "Software engineer building full-stack products, backend services and AI-powered tools. M.S. in Computer Science from the University of Florida, open to full-time software engineering roles.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: { icon: "/favicon.ico" },
  /* What LinkedIn, Slack, iMessage and others show when the link is shared */
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ruchita Potamsetti",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og/home.png",
        width: 1200,
        height: 630,
        alt: "Ruchita Potamsetti, Software Engineer, with her illustrated character at a laptop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og/home.png"],
  },
};

interface RootLayoutProps {
  /**
   * Children represents the currently rendered page component tree.
   */
  readonly children: ReactNode;
}

/**
 * RootLayout wires global styles, fonts, the color theme and the shared site chrome.
 * The inline script in <head> sets the theme before the page paints, so a visitor
 * on a light-mode device never sees a flash of the dark theme.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <LazyCustomCursor />
        <Header />
        {children}
        <Footer />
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
