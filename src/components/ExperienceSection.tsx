"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioExperience } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection({
  experiences,
}: {
  experiences: PortfolioExperience[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-row", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".exp-list",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!experiences.length) return null;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-t border-hairline py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Experience and education
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Enterprise Android engineering, automated mobile DevOps pipelines, and multiplatform software foundations.
          </p>
        </div>

        <div className="exp-list mt-10 divide-y divide-hairline border-t border-b border-hairline">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="exp-row grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-ink">
                  {item.organization}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {item.location}, {item.type}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="max-w-[64ch] text-sm leading-relaxed text-ink">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="max-w-[66ch] text-sm leading-relaxed text-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[4px] border border-hairline bg-surface px-2 py-0.5 text-xs font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
