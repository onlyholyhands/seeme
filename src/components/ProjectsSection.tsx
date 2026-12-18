"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import type { PortfolioProject } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

const SYMMETRICAL_SPANS = [
  "md:col-span-6",
  "md:col-span-6",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

export function ProjectsSection({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  if (!projects.length) return null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-t border-hairline bg-surface/60 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Selected projects
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Native Android applications, machine learning backends, and full-stack web systems.
          </p>
        </div>

        <div className="bento-grid mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-flow-dense">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setSelected(project)}
              className={`bento-card group flex flex-col overflow-hidden rounded-[16px] border border-hairline bg-paper p-3 text-left transition-colors hover:border-ink/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                SYMMETRICAL_SPANS[index % SYMMETRICAL_SPANS.length] ?? "md:col-span-4"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-hairline bg-surface">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} project cover`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[4px] border border-hairline bg-canvas px-2 py-0.5 text-xs font-medium text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[16px] border border-hairline bg-paper p-6 md:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-muted">
                  {selected.category}, {selected.platform}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-semibold tracking-tight text-ink"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-canvas text-ink hover:border-ink/40"
              >
                <X size={18} weight="regular" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-hairline bg-surface">
              <Image
                src={selected.coverImage}
                alt={`${selected.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink">
              {selected.fullDesc}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-hairline pt-4 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-medium text-muted">Problem</h4>
                <p className="mt-1 text-sm text-ink">{selected.problem}</p>
              </div>
              <div>
                <h4 className="text-xs font-medium text-muted">Approach</h4>
                <p className="mt-1 text-sm text-ink">{selected.approach}</p>
              </div>
              <div>
                <h4 className="text-xs font-medium text-muted">Solution</h4>
                <p className="mt-1 text-sm text-ink">{selected.solution}</p>
              </div>
              <div>
                <h4 className="text-xs font-medium text-muted">Outcomes</h4>
                <p className="mt-1 text-sm text-ink">{selected.outcomes}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
              <div className="flex flex-wrap gap-2">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-[4px] border border-hairline bg-canvas px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${selected.slug}`}
                  className="inline-flex h-9 items-center justify-center rounded-full border border-hairline bg-canvas px-4 text-sm font-medium text-ink hover:border-ink/40 whitespace-nowrap"
                >
                  Full case study
                </Link>
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover whitespace-nowrap"
                  >
                    <span>View repository</span>
                    <ArrowUpRight size={15} weight="regular" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
