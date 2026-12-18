"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioCapability } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection({
  statement,
  capabilities,
}: {
  statement: string;
  capabilities: PortfolioCapability[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".scrub-word");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.03,
            ease: "none",
            scrollTrigger: {
              trigger: ".scrub-statement",
              start: "top 85%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const words = statement.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-hairline bg-surface/60 py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-hairline bg-surface">
          <Image
            src="/images/about-studio.jpg"
            alt="Minimalist mobile engineering studio desk with smartphone, laptop, and natural greenery"
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-medium text-muted">About</h2>
            <p className="scrub-statement mt-3 text-xl font-medium tracking-tight leading-snug text-ink sm:text-2xl">
              {words.map((word, idx) => (
                <span key={idx} className="scrub-word inline-block mr-[0.25em]">
                  {word}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
            {capabilities.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
