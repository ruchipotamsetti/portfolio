"use client";

import { useCallback, useEffect, useRef } from "react";
import type { JSX, ComponentType } from "react";
import { gsap } from "gsap";
import { skillCategories } from "@content/portfolio";
import { usePrefersReducedMotion } from "@hooks/usePrefersReducedMotion";

/* ── react-icons imports (tree-shaken per icon) ── */
import { FaReact, FaPython, FaGitAlt, FaDocker } from "react-icons/fa";
import {
  SiTypescript,
  SiJavascript,
  SiGo,
  SiNextdotjs,
  SiMui,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiApachekafka,
  SiFastapi,
  SiPlotly,
  SiLangchain,
  SiOpenai,
  SiOllama,
  SiScikitlearn,
  SiClaude,
  SiGithubcopilot,
  SiPytest,
  SiGithubactions,
} from "react-icons/si";
import { HiCode } from "react-icons/hi";
import { RiSupabaseFill, RiTailwindCssFill } from "react-icons/ri";
import { DiRedis } from "react-icons/di";
import { BsDatabase } from "react-icons/bs";
/**
 * Icon map — maps the `icon` key from portfolio.ts to a react-icons component.
 * To add a new skill, just add a new entry here and in portfolio.ts.
 */
const SKILL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  python: FaPython,
  typescript: SiTypescript,
  javascript: SiJavascript,
  go: SiGo,
  sql: BsDatabase,
  react: FaReact,
  nextjs: SiNextdotjs,
  tailwind: RiTailwindCssFill,
  mui: SiMui,
  plotly: SiPlotly,
  fastapi: SiFastapi,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  redis: DiRedis,
  kafka: SiApachekafka,
  prisma: SiPrisma,
  supabase: RiSupabaseFill,
  langchain: SiLangchain,
  openai: SiOpenai,
  ollama: SiOllama,
  scikitlearn: SiScikitlearn,
  claude: SiClaude,
  copilot: SiGithubcopilot,
  pytest: SiPytest,
  githubactions: SiGithubactions,
  docker: FaDocker,
  git: FaGitAlt,
};

/** Category accent colors. */
const CATEGORY_COLORS: Record<string, string> = {
  "Languages": "#38bdf8",
  "Frontend": "#f472b6",
  "Backend and data": "#a855f7",
  "AI": "#34d399",
  "Testing and delivery": "#facc15",
};

/** Category accent as subtle border glow. */
const CATEGORY_GLOW: Record<string, string> = {
  "Languages": "rgba(56,189,248,0.25)",
  "Frontend": "rgba(244,114,182,0.25)",
  "Backend and data": "rgba(168,85,247,0.25)",
  "AI": "rgba(52,211,153,0.25)",
  "Testing and delivery": "rgba(250,204,21,0.25)",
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
