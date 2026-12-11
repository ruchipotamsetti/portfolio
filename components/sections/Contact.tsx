"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import type { JSX } from "react";
import { contactDetails, heroContent } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";
import { useScrollTrigger, type ScrollTriggerSetup } from "@hooks/useScrollTrigger";
import { trackClick } from "@/lib/analytics";

/**
 * Contact closes the page: what Ruchita is looking for and how to reach her.
 * A subtle background color shift signals the narrative conclusion,
 * and the BackgroundScene ribbons return to their calmest state —
 * mirroring the Hero section and giving the entire page a sense of closure.
 */
export default function Contact(): JSX.Element {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(contactDetails.emailRaw);
      } else {
        /* Fallback for non-secure contexts (e.g. http://localhost) */
        const ta = document.createElement("textarea");
        ta.value = contactDetails.emailRaw;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Silently fail if copy is blocked */
    }
  }, []);

  const setupContactScroll = useCallback<ScrollTriggerSetup>(
    ({ scope, gsap, selector }) => {
      const heading = selector(".contact-heading");
      const subtext = selector(".contact-subtext");
      const emailLink = selector(".contact-email");
      const socials = selector(".contact-social");
      const bgOverlay = selector(".contact-bg-overlay");
      const wipe = selector(".contact-wipe");

      if (prefersReducedMotion) {
        gsap.set([heading, subtext, emailLink, socials], { opacity: 1, y: 0 });
        gsap.set(bgOverlay, { opacity: 1 });
        gsap.set(wipe, { scaleX: 1, opacity: 0 });
        return;
      }

      /* ── Horizontal wipe sweep ── */
      gsap.set(wipe, { scaleX: 0, opacity: 1 });
      const wipeTl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 95%",
          end: "top 55%",
          scrub: true,
        },
      });
      wipeTl.to(wipe, { scaleX: 1, duration: 0.6, ease: "power2.inOut" });
      wipeTl.to(wipe, { opacity: 0, duration: 0.3, ease: "power1.out" });

      /* ── Background color shift overlay ── */
      gsap.set(bgOverlay, { opacity: 0 });
      gsap.to(bgOverlay, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top 90%",
          end: "top 40%",
          scrub: true,
        },
      });

      /* ── Heading slides up ── */
      gsap.set(heading, { opacity: 0, y: 30 });
      gsap.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 80%",
          end: "top 55%",
          scrub: true,
        },
      });

      /* ── Subtext fades in ── */
      gsap.set(subtext, { opacity: 0, y: 20 });
      gsap.to(subtext, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 70%",
          end: "top 45%",
          scrub: true,
        },
      });

      /* ── Email link fades in with stagger ── */
      gsap.set(emailLink, { opacity: 0, y: 15 });
      gsap.to(emailLink, {
        opacity: 1,
        y: 0,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 60%",
          end: "top 40%",
          scrub: true,
        },
      });

      /* ── Social links stagger in ── */
      gsap.set(socials, { opacity: 0, y: 10 });
      gsap.to(socials, {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          trigger: scope,
          start: "top 55%",
          end: "top 35%",
          scrub: true,
        },
      });
    },
    [prefersReducedMotion],
  );

  const contactRef = useScrollTrigger({
    callback: setupContactScroll,
    deps: [prefersReducedMotion],
  });

  return (
    <section id="contact" ref={contactRef} className="relative px-4 pb-12 pt-12 sm:px-6 md:pb-24 md:pt-24">
      {/* ── Horizontal wipe line — sweeps left→right at the top of Contact ── */}
      <div className="contact-wipe pointer-events-none absolute left-0 right-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[var(--nav-hover-color)] to-transparent" />

      {/* Subtle background color shift overlay — signals narrative end */}
      <div className="contact-bg-overlay pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-transparent via-indigo-950/15 to-indigo-950/25" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* ── Contact card ── */}
        <div className="contact-card rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-10 text-center backdrop-blur-sm sm:px-14 sm:py-20">
          <div className="relative mx-auto mb-6 h-24 w-24 sm:h-28 sm:w-28">
            <div className="doodle-bubble absolute inset-[-6%] rounded-full" />
            <Image
              src="/character/waving.webp"
              alt=""
              fill
              sizes="7rem"
              className="object-contain"
              unoptimized
            />
          </div>
          <h2 className="contact-heading text-3xl font-semibold text-slate-50 sm:text-4xl md:text-5xl">
            Let&rsquo;s talk.
          </h2>
          <p className="contact-subtext mx-auto mt-5 max-w-md text-base text-slate-300 sm:text-lg">
            I&rsquo;m looking for a full-time software engineering role. If you&rsquo;re hiring, or you want to talk about something on this page, email me.
          </p>

          {/* ── Email action buttons ── */}
          <div className="contact-email mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              className="contact-send-btn inline-flex items-center justify-center rounded-full bg-slate-50 px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-white"
              href={`mailto:${contactDetails.emailRaw}`}
              {...trackClick("Email link", { location: "contact" })}
            >
              Send an email
            </a>
            <button
              type="button"
              className="contact-copy-btn inline-flex items-center justify-center rounded-full border border-white/15 bg-transparent px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
              onClick={handleCopy}
              {...trackClick("Copy email")}
            >
              {copied ? "Copied!" : "Copy email address"}
            </button>
          </div>
        </div>

        {/* Social links — below the card */}
        <div className="mt-6 flex justify-center gap-3">
          {heroContent.socials
            .filter((social) => social.label !== "Email")
            .map((social) => (
            <a
              key={social.href}
              href={social.href}
              {...trackClick("Social link", { site: social.label.toLowerCase(), location: "contact" })}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="contact-social flex h-10 items-center justify-center rounded-full border border-white/15 px-5 text-slate-300 transition hover:text-[var(--nav-hover-color)]"
            >
              <span className="text-xs font-semibold">{social.label}</span>
            </a>
          ))}
          <a
            href={heroContent.resume}
            download="Ruchita_Potamsetti_Resume.pdf"
            {...trackClick("Resume download", { location: "contact" })}
            className="contact-social flex h-10 items-center justify-center rounded-full border border-white/15 px-5 text-slate-300 transition hover:text-[var(--nav-hover-color)]"
          >
            <span className="text-xs font-semibold">Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
