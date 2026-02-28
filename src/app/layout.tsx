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
import { Analytics } from "@vercel/analytics/next"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Portfolio | Ruchita Potamsetti",
  icons: { icon: "/favicon.ico" },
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
          <Footer />
        </SmoothScroller>
      </body>
    </html>
  );
}
