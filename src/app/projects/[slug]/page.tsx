import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/queries";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || project.status !== "published") {
    return { title: "Project — Eze Joel" };
  }
  return {
    title: `${project.title} — Eze Joel`,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project || project.status !== "published") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-hairline sticky top-0 bg-canvas/90 backdrop-blur-md z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink transition"
          >
            <ArrowLeft size={16} />
            <span>Back to portfolio</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-paper px-4 text-xs font-medium text-ink hover:border-ink/40 transition"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-medium text-accent-ink hover:bg-accent-hover transition"
              >
                <span>Live site</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-16 space-y-10">
        <div>
          <p className="text-xs font-medium text-muted">{project.category}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted">
            {project.fullDescEn || project.shortDescEn}
          </p>
        </div>

        {project.coverImage && (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-hairline bg-surface">
            <Image
              src={project.coverImage}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-2">
          {project.problem && (
            <div>
              <h2 className="text-xs font-medium text-muted">Problem</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {project.problem}
              </p>
            </div>
          )}
          {project.approach && (
            <div>
              <h2 className="text-xs font-medium text-muted">Approach</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {project.approach}
              </p>
            </div>
          )}
          {project.solution && (
            <div>
              <h2 className="text-xs font-medium text-muted">Solution</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {project.solution}
              </p>
            </div>
          )}
          {project.outcomes && (
            <div>
              <h2 className="text-xs font-medium text-muted">Outcomes</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {project.outcomes}
              </p>
            </div>
          )}
        </div>

        {project.skills.length > 0 && (
          <div className="border-t border-hairline pt-6">
            <h2 className="text-xs font-medium text-muted mb-3">
              Technologies
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.skills.map((item) => (
                <span
                  key={item.skillId}
                  className="rounded-[4px] border border-hairline bg-paper px-3 py-1 text-xs font-medium text-ink"
                >
                  {item.skill.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
