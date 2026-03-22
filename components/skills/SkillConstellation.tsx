"use client";

import { useCallback, useEffect, useRef } from "react";
import type { JSX, ComponentType } from "react";
import { gsap } from "gsap";
import { skillCategories } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

/* ── react-icons imports (tree-shaken per icon) ── */
import { FaHtml5, FaCss3Alt, FaReact, FaPython, FaJava, FaGitAlt, FaAws, FaDocker,FaNode } from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiMui,
  SiCplusplus,
  SiPostgresql,
  SiMongodb,
  SiVercel,
  SiVite,
  SiPrisma,
  SiStreamlit,
  SiApachekafka
} from "react-icons/si";
import { HiCode } from "react-icons/hi";
import { AiOutlineKubernetes } from "react-icons/ai";
import { VscVscode } from "react-icons/vsc";
import { RiSupabaseFill, RiTailwindCssFill } from "react-icons/ri";
import { DiRedis } from "react-icons/di";
/**
 * Icon map — maps the `icon` key from portfolio.ts to a react-icons component.
 * To add a new skill, just add a new entry here and in portfolio.ts.
 */
const SKILL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  html: FaHtml5,
  css: FaCss3Alt,
  react: FaReact,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  mui: SiMui,
  cpp: SiCplusplus,
  python: FaPython,
  java: FaJava,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  git: FaGitAlt,
  vercel: SiVercel,
  vite: SiVite,
  aws: FaAws,
  kubernetes: AiOutlineKubernetes,
  docker: FaDocker,
  vscode: VscVscode,
  supabase: RiSupabaseFill,
  nodejs: FaNode,
  prisma: SiPrisma,
  streamlit: SiStreamlit,
  tailwind: RiTailwindCssFill,
  kafka: SiApachekafka,
  redis: DiRedis,
};

/** Category accent colors. */
const CATEGORY_COLORS: Record<string, string> = {
  "Frontend Development": "#38bdf8",
  "Backend Development": "#a855f7",
  "Cloud and DevOps": "#facc15",
  "Tools and Technologies": "#f472b6",
};

/** Category accent as subtle border glow. */
const CATEGORY_GLOW: Record<string, string> = {
  "Frontend Development": "rgba(56,189,248,0.25)",
  "Backend Development": "rgba(168,85,247,0.25)",
  "Cloud and DevOps": "rgba(250,204,21,0.25)",
  "Tools and Technologies": "rgba(244,114,182,0.25)",
};

/**
 * SkillConstellation renders an animated 2D skill grid with category grouping,
 * floating hover effects, and GSAP-driven stagger entrance. Each skill badge
 * subtly floats with a randomised sine-wave animation, and scales up on hover.
 * Entirely DOM-based — no Canvas/WebGL.
 */
export default function SkillConstellation(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  /* ── Gentle floating animation on each badge ── */
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const badges = containerRef.current.querySelectorAll<HTMLElement>(".skill-badge");
    const tweens: gsap.core.Tween[] = [];

    badges.forEach((badge, i) => {
      const yAmount = 4 + Math.random() * 4; // 4-8px float
      const duration = 2.5 + Math.random() * 1.5; // 2.5-4s per cycle
      const delay = i * 0.15; // stagger start

      const tween = gsap.to(badge, {
        y: `-=${yAmount}`,
        duration,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay,
      });

      tweens.push(tween);
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [prefersReducedMotion]);

  /* ── Hover handlers ── */
  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const el = e.currentTarget;
      gsap.to(el, {
        scale: 1.08,
        boxShadow: `0 0 20px ${el.dataset.glow ?? "rgba(96,165,250,0.3)"}`,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [prefersReducedMotion],
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      gsap.to(e.currentTarget, {
        scale: 1,
        boxShadow: "0 0 0px rgba(0,0,0,0)",
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    [prefersReducedMotion],
  );

  return (
    <div ref={containerRef} className="space-y-8">
      {skillCategories.map((category) => {
        const color = CATEGORY_COLORS[category.label] ?? "#60a5fa";
        const glow = CATEGORY_GLOW[category.label] ?? "rgba(96,165,250,0.25)";

        return (
          <div key={category.label} className="skill-category">
            {/* Category heading with colored accent dot */}
            <div className="mb-4 flex items-center gap-2.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                {category.label}
              </h3>
            </div>

            {/* Skill badge grid */}
            <div className="flex flex-wrap gap-3">
              {category.items.map((item) => {
                const IconComponent = SKILL_ICONS[item.icon] ?? HiCode;
                return (
                  <div
                    key={item.title}
                    data-glow={glow}
                    className="skill-badge flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors"
                    style={{
                      borderColor: `color-mix(in srgb, ${color} 20%, transparent)`,
                      background: `var(--skill-badge-bg, linear-gradient(135deg, rgba(15,23,42,0.8), rgba(15,23,42,0.5)))`,
                    }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <IconComponent className="h-6 w-6 flex-shrink-0 text-slate-300" />
                    <span className="text-sm font-medium text-slate-200">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
