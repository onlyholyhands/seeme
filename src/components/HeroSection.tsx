"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowRight, Code } from "@phosphor-icons/react";
import type { PortfolioProfile } from "@/lib/portfolio-data";

export interface HeroSkillItem {
  id: string;
  name: string;
  icon?: string | null;
}

const SPECIALTIES = [
  "Mobile Engineering",
  "Jetpack Compose",
  "Clean Architecture",
  "Backend & DevOps",
];

const FALLBACK_SKILLS: HeroSkillItem[] = [
  { id: "kotlin", name: "Kotlin" },
  { id: "compose", name: "Jetpack Compose" },
  { id: "android", name: "Android SDK" },
  { id: "fastapi", name: "FastAPI" },
  { id: "docker", name: "Docker" },
  { id: "aws", name: "AWS" },
];

function DotMatrixAura() {
  const dots = useMemo(() => {
    const size = 34;
    const center = (size - 1) / 2;
    const maxRadius = size / 2;
    const result: { x: number; y: number; opacity: number }[] = [];

    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        const dx = col - center;
        const dy = row - center;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > maxRadius) continue;

        const radialFalloff = Math.max(0, 1 - dist / maxRadius);
        const hash =
          Math.abs(Math.sin(row * 12.9898 + col * 78.233) * 43758.5453) % 1;

        if (hash < 0.22 && radialFalloff < 0.75) continue;
        let level = 0.06;
        if (hash > 0.84) level = 0.34;
        else if (hash > 0.62) level = 0.22;
        else if (hash > 0.38) level = 0.13;

        const opacity = Number(
          (level * Math.pow(radialFalloff, 0.85)).toFixed(3)
        );
        if (opacity <= 0.025) continue;

        result.push({ x: col * 11, y: row * 11, opacity });
      }
    }
    return result;
  }, []);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 374 374"
      className="pointer-events-none absolute -top-6 left-1/2 h-80 w-80 -translate-x-1/2 sm:h-[420px] sm:w-[420px] md:h-[470px] md:w-[470px]"
    >
      {dots.map((dot, idx) => (
        <rect
          key={idx}
          x={dot.x}
          y={dot.y}
          width="5.5"
          height="5.5"
          rx="1.5"
          fill="#142219"
          fillOpacity={dot.opacity}
        />
      ))}
    </svg>
  );
}

export function HeroSection({
  profile,
  skills,
}: {
  profile: PortfolioProfile;
  skills: HeroSkillItem[];
}) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeSpecialty, setActiveSpecialty] = useState(1);

  const baseSkills = skills.length > 0 ? skills : FALLBACK_SKILLS;
  // Ensure each half-track is wide enough to fill wide viewports seamlessly
  const repeatedHalf =
    baseSkills.length < 8 ? [...baseSkills, ...baseSkills] : baseSkills;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-portrait-wrap", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden pt-4 pb-4 md:pt-8 md:pb-5"
    >
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(8rem,26vw,21rem)] font-black uppercase tracking-[-0.03em] leading-none text-ink/[0.03]"
      >
        {profile.name}
      </span>

      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 lg:px-8">
        <h1 className="font-display hero-reveal relative z-0 text-center text-[clamp(4.2rem,14.5vw,10.25rem)] font-black uppercase tracking-[-0.02em] leading-[0.88] text-accent">
          {profile.name}
        </h1>

        <div className="relative z-10 -mt-4 grid grid-cols-1 items-center gap-6 md:-mt-14 lg:-mt-18 md:grid-cols-12 md:gap-4">
          <div className="hero-reveal order-2 flex flex-col items-start md:order-1 md:col-span-3 md:self-start md:pt-24 lg:pt-28">
            <p className="max-w-[26ch] text-base font-bold leading-snug text-ink sm:text-lg">
              Hey there! I&apos;m a {profile.role} working in the global
              marketplace.
            </p>

            <a
              href="#contact"
              className="mt-14 md:mt-20 inline-flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-ink transition-colors hover:text-accent"
            >
              <span>{"// HIRE ME"}</span>
              <ArrowRight size={15} weight="bold" />
            </a>
          </div>

          <div className="hero-portrait-wrap relative order-1 flex justify-center md:order-2 md:col-span-6">
            <DotMatrixAura />

            <div
              className="relative shrink-0 h-[330px] w-[440px] sm:h-[380px] sm:w-[500px] md:h-[440px] md:w-[580px] lg:h-[500px] lg:w-[660px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 72%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, black 72%, transparent 100%)",
              }}
            >
              <Image
                src="/images/me-cropped.png"
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 768px) 500px, 660px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          <div className="hero-reveal order-3 hidden flex-col items-start md:flex md:col-span-3 md:items-end md:pt-12 md:text-right">
            <ul className="space-y-2">
              {SPECIALTIES.map((item, idx) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setActiveSpecialty(idx)}
                    className={`text-left text-base transition-colors sm:text-lg ${
                      idx === activeSpecialty
                        ? "font-medium text-ink"
                        : "text-muted/55 hover:text-ink"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="hero-reveal hero-marquee-wrap relative z-10 -mt-2 overflow-hidden pt-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
          }}
        >
          <div className="animate-hero-marquee flex w-max items-center">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex shrink-0 items-center gap-10 pr-10"
              >
                {repeatedHalf.map((skill, idx) => (
                  <div
                    key={`${copyIdx}-${skill.id}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-muted/85 whitespace-nowrap"
                  >
                    {skill.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={skill.icon}
                        alt=""
                        className="h-4 w-4 object-contain opacity-80"
                      />
                    ) : (
                      <Code size={16} weight="regular" />
                    )}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
