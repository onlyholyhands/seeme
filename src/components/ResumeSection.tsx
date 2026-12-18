"use client";

import { useState } from "react";
import { ArrowUpRight, DownloadSimple } from "@phosphor-icons/react";
import type {
  PortfolioCapability,
  PortfolioExperience,
  PortfolioProfile,
} from "@/lib/portfolio-data";

export function ResumeSection({
  profile,
  experiences,
  capabilities,
}: {
  profile: PortfolioProfile;
  experiences: PortfolioExperience[];
  capabilities: PortfolioCapability[];
}) {
  const [viewMode, setViewMode] = useState<"pdf" | "summary">("pdf");

  return (
    <section
      id="resume"
      className="border-t border-hairline bg-surface/60 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Resume
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
              Inspect the full curriculum vitae inline or download a clean PDF copy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`h-9 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap ${
                viewMode === "pdf"
                  ? "bg-ink text-paper"
                  : "border border-hairline bg-paper text-ink hover:border-ink/40"
              }`}
            >
              PDF Preview
            </button>
            <button
              type="button"
              onClick={() => setViewMode("summary")}
              className={`h-9 rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap ${
                viewMode === "summary"
                  ? "bg-ink text-paper"
                  : "border border-hairline bg-paper text-ink hover:border-ink/40"
              }`}
            >
              Structured View
            </button>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:border-ink/40 whitespace-nowrap"
            >
              <span>Open tab</span>
              <ArrowUpRight size={14} weight="regular" />
            </a>
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-accent px-4 text-xs font-medium text-accent-ink transition-all hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap"
            >
              <DownloadSimple size={15} weight="regular" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {viewMode === "pdf" ? (
          <div className="mt-6 overflow-hidden rounded-[12px] border border-hairline bg-paper">
            <iframe
              src={`${profile.resumePath}#view=FitH`}
              title={`${profile.name} Resume`}
              className="h-[520px] w-full"
            />
          </div>
        ) : (
          <div className="mt-6 rounded-[12px] border border-hairline bg-paper p-6 md:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {profile.role}, {profile.location}
                </p>
              </div>
              <p className="text-sm text-muted">{profile.email}</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-8">
                <h4 className="text-xs font-semibold text-ink">Experience</h4>
                {experiences.map((exp) => (
                  <div key={exp.id} className="border-t border-hairline pt-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {exp.role}, {exp.organization}
                      </p>
                      <span className="font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{exp.summary}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-5 lg:col-span-4">
                <h4 className="text-xs font-semibold text-ink">Core Skills</h4>
                {capabilities.map((group) => (
                  <div key={group.title} className="border-t border-hairline pt-3.5">
                    <p className="text-sm font-medium text-ink">{group.title}</p>
                    <ul className="mt-2 space-y-1">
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
        )}
      </div>
    </section>
  );
}
