import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroller from "@components/ui/SmoothScroller";
import ScrollProgress from "@components/ui/ScrollProgress";
import Header from "@components/layout/Header";
import Footer from "@components/layout/Footer";
import PointerTracker from "@components/ui/PointerTracker";
import LazyCustomCursor from "@components/ui/LazyCustomCursor";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { UMAMI_WEBSITE_ID } from "@/lib/analytics";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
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
 * RootLayout wires global styles, pointer-driven background effects, and the shared site chrome.
 * This is a server component — client interactivity is handled by child components.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className={`${spaceGrotesk.className} min-h-screen bg-transparent text-slate-100 antialiased`}>
        <PointerTracker />
        <SmoothScroller>
          <ScrollProgress />
          <Header />
          <LazyCustomCursor />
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
          <Footer />
        </SmoothScroller>
      </body>
    </html>
  );
}
