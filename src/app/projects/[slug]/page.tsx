import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/queries";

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
    <div className="min-h-screen bg-[#080808] text-[#F4F5F0] font-[family-name:var(--font-sans)] selection:bg-[#3B82F6] selection:text-white">
      {/* HEADER / NAVIGATION */}
      <header className="border-b border-[#1f222a] sticky top-0 bg-[#080808]/90 backdrop-blur-md z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[#8a8f98] hover:text-[#F4F5F0] transition group font-mono"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-[#8a8f98] hover:text-white px-3 py-1.5 rounded-lg bg-[#ffffff0a] border border-[#ffffff10] transition"
              >
                GitHub Code ↗
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-wider text-white px-3 py-1.5 rounded-lg bg-[#3B82F6] hover:bg-blue-600 transition"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </header>

      {/* HERO / OVERVIEW */}
      <main className="max-w-4xl mx-auto px-6 py-16 space-y-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#3B82F6]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-[#8a8f98]">·</span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#8a8f98]">
              {project.tagKey}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F0]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#c5c8cf] leading-relaxed pt-2">
            {project.shortDescEn}
          </p>
        </div>

        {/* COVER MEDIA */}
        <div className="rounded-2xl overflow-hidden border border-[#1f222a] bg-[#12141a] aspect-video relative shadow-2xl">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* SKILLS / TECH STACK */}
        {project.skills && project.skills.length > 0 && (
          <div className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a] space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8a8f98]">
              Technologies & Architecture
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.skills.map((ps) => (
                <span
                  key={ps.skillId}
                  className="px-3 py-1 rounded-lg bg-[#16181f] border border-[#2a2e39] text-xs font-mono text-[#F4F5F0]"
                >
                  {ps.skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* FULL CASE STUDY SECTIONS */}
        <div className="grid grid-cols-1 gap-12 pt-4">
          {project.fullDescEn && (
            <section className="space-y-4 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">Project Overview</h2>
              <div className="text-base text-[#c5c8cf] leading-relaxed whitespace-pre-wrap">
                {project.fullDescEn}
              </div>
            </section>
          )}

          {project.problem && (
            <section className="space-y-4 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">The Challenge & Problem</h2>
              <div className="text-base text-[#c5c8cf] leading-relaxed whitespace-pre-wrap">
                {project.problem}
              </div>
            </section>
          )}

          {project.approach && (
            <section className="space-y-4 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">Architectural Approach</h2>
              <div className="text-base text-[#c5c8cf] leading-relaxed whitespace-pre-wrap">
                {project.approach}
              </div>
            </section>
          )}

          {project.solution && (
            <section className="space-y-4 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">The Implementation & Solution</h2>
              <div className="text-base text-[#c5c8cf] leading-relaxed whitespace-pre-wrap">
                {project.solution}
              </div>
            </section>
          )}

          {project.outcomes && (
            <section className="space-y-4 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">Results & Key Outcomes</h2>
              <div className="text-base text-[#c5c8cf] leading-relaxed whitespace-pre-wrap">
                {project.outcomes}
              </div>
            </section>
          )}

          {/* ADDITIONAL GALLERY IMAGES */}
          {project.images && project.images.length > 0 && (
            <section className="space-y-6 border-t border-[#1f222a] pt-10">
              <h2 className="text-xl font-bold text-[#F4F5F0]">Visual Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.images.map((img) => (
                  <div
                    key={img.id}
                    className="rounded-xl overflow-hidden border border-[#1f222a] bg-[#12141a] space-y-2 p-2"
                  >
                    <img
                      src={img.url}
                      alt={img.alt || project.title}
                      className="w-full rounded-lg object-cover"
                    />
                    {img.caption && (
                      <p className="text-xs font-mono text-[#8a8f98] px-2 py-1">
                        {img.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* BOTTOM CTA */}
        <div className="pt-16 border-t border-[#1f222a] flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-mono text-[#8a8f98] hover:text-white transition"
          >
            ← BACK TO ALL PROJECTS
          </Link>
          <a
            href="mailto:franciscopachecojob@gmail.com"
            className="text-sm font-mono text-[#3B82F6] hover:underline"
          >
            GET IN TOUCH ↗
          </a>
        </div>
      </main>
    </div>
  );
}
