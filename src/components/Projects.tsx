"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCanvasWave } from "../canvas/CanvasWave";

const TAG_LABELS: Record<string, string> = {
  proj1_tag: "ENTERPRISE · 2026",
  proj2_tag: "PERSONAL · 2025",
  proj3_tag: "PERSONAL · 2026",
  proj4_tag: "NEXT · IN PROGRESS",
  proj5_tag: "PERSONAL · 2025",
};

const DESC_FALLBACKS: Record<string, string> = {
  proj1_desc:
    "Native Android application built with Jetpack Compose for energy bill management. Features Clean Architecture, multi-module setup, and real-time data source switching (Retrofit/RetroMock).",
  proj2_desc:
    "Android application built for tabletop RPG groups to simplify session planning. Automatically highlights the best dates based on group attendance availability.",
  proj3_desc:
    "Designed and developed from scratch to showcase selected work, front-end skills, and personal branding.",
  proj4_desc:
    "Currently developing a unified mobile application (Android & iOS) using KMP to share business logic across platforms.",
  proj5_desc:
    "Educational intelligence platform using ML to predict academic risk. Full-stack: FastAPI + scikit-learn backend (RandomForest, F1: 0.985) and native Android app built with Kotlin + Jetpack Compose.",
};

const LINK_LABELS: Record<string, string> = {
  proj_link_github: "View on GitHub",
  proj_link_source: "Source code",
  proj_link_soon: "Coming soon",
  proj_link_live: "Live Demo",
};

export interface ProjectData {
  id?: string;
  slug?: string;
  title: string;
  titleAccent?: string;
  tagKey: string;
  descKey?: string;
  descText?: string;
  linkKey?: string;
  stack: string[];
  img: string;
  link: string;
}

const projectsList: ProjectData[] = [
  {
    title: "Minerva",
    tagKey: "proj5_tag",
    descKey: "proj5_desc",
    linkKey: "proj_link_github",
    stack: ["Python", "FastAPI", "scikit-learn", "Kotlin", "Compose"],
    img: "/img/projects/minerva-cover.png",
    link: "https://github.com/pach24/Minerva",
  },
  {
    title: "S&R",
    tagKey: "proj2_tag",
    descKey: "proj2_desc",
    linkKey: "proj_link_github",
    stack: ["Kotlin", "Compose", "Firebase", "MVVM"],
    img: "/img/projects/s&r-cover.png",
    link: "https://github.com/pach24/Schednd",
  },
  {
    title: "IberQube",
    tagKey: "proj1_tag",
    descKey: "proj1_desc",
    linkKey: "proj_link_github",
    stack: ["Compose", "Hilt", "Clean Arch", "Retrofit"],
    img: "/img/projects/IB2026FranciscoPG-cover.jpg",
    link: "https://github.com/pach24/IB2026FranciscoPG",
  },
  {
    title: "Flow Portfolio",
    titleAccent: "Portfolio",
    tagKey: "proj3_tag",
    descKey: "proj3_desc",
    linkKey: "proj_link_soon",
    stack: ["HTML5", "CSS3", "JS Vanilla", "Components"],
    img: "/img/projects/portfolio-cover.png",
    link: "#",
  },
];

function ProjectCard({ project }: { project: ProjectData }) {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    };
    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, []);

  const hasLink = project.link && project.link !== "#";
  const tagDisplay = TAG_LABELS[project.tagKey] || project.tagKey;
  const descDisplay = project.descText || (project.descKey ? DESC_FALLBACKS[project.descKey] || "" : "");
  const linkLabel = project.linkKey ? LINK_LABELS[project.linkKey] || "View Project" : "View Project";

  return (
    <article
      className="proj-card"
      data-reveal="true"
      ref={cardRef}
      style={{ cursor: "pointer" }}
    >
      <div className="proj-mock">
        <img src={project.img} alt={project.title} loading="lazy" />
      </div>
      <div className="proj-meta">
        <span className="proj-tag">{tagDisplay}</span>
        <h3 className="proj-title">
          {project.slug ? (
            <Link href={`/projects/${project.slug}`} className="hover:underline">
              {project.titleAccent ? (
                <>
                  Flow <span className="dot-accent">Portfolio</span>
                </>
              ) : (
                project.title
              )}
            </Link>
          ) : project.titleAccent ? (
            <>
              Flow <span className="dot-accent">Portfolio</span>
            </>
          ) : (
            project.title
          )}
        </h3>
        <p className="proj-desc">{descDisplay}</p>
        <div className="proj-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <a
          className="proj-link"
          href={project.link}
          target={hasLink && !project.link.startsWith("/") ? "_blank" : "_self"}
          rel="noopener"
        >
          {linkLabel}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M3 9L9 3H4M9 3V8"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </div>
    </article>
  );
}

export interface DynamicProjectSkill {
  skill: {
    name: string;
  };
}

export interface DynamicProject {
  id: string;
  slug: string;
  title: string;
  tagKey: string;
  shortDescEn: string;
  shortDescEs: string;
  coverImage: string;
  githubUrl?: string | null;
  liveUrl?: string | null;
  linkKey?: string;
  skills?: DynamicProjectSkill[];
}

export function Projects({ dynamicProjects }: { dynamicProjects?: DynamicProject[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useScrollReveal<HTMLElement>();

  useCanvasWave(canvasRef, sectionRef);

  const displayList: ProjectData[] =
    dynamicProjects && dynamicProjects.length > 0
      ? dynamicProjects.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          titleAccent: p.title === "Flow Portfolio" ? "Portfolio" : undefined,
          tagKey: p.tagKey,
          descText: p.shortDescEn,
          linkKey:
            p.linkKey ||
            (p.githubUrl
              ? "proj_link_github"
              : p.liveUrl
              ? "proj_link_live"
              : "proj_link_github"),
          stack: p.skills?.map((s) => s.skill.name) || [],
          img: p.coverImage,
          link: p.githubUrl || p.liveUrl || `/projects/${p.slug}`,
        }))
      : projectsList;

  return (
    <section
      id="projects"
      className="section projects"
      ref={(el) => {
        sectionRef.current = el;
        revealRef.current = el;
      }}
    >
      <canvas id="projects-canvas" className="section-canvas" ref={canvasRef} />
      <div className="section-inner">
        <div className="section-head">
          <span className="section-num mono">03</span>
          <span className="section-tag mono">— SELECTED WORK</span>
        </div>
        <div className="projects-head">
          <h2 className="h-display" data-reveal="true">
            <span>Selected </span>
            <span className="serif italic">systems, </span>
            <span>built to last.</span>
          </h2>
          <p className="lede-sm" data-reveal="true">
            Production and engineering work focused on clean architecture, domain modeling, and
            real-world problem solving.
          </p>
        </div>
      </div>
      <div className="section-inner">
        <div className="project-grid" id="project-scroller">
          {displayList.map((item, idx) => (
            <ProjectCard key={item.id || idx} project={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
