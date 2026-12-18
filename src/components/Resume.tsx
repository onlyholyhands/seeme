"use client";

import React, { useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

function TiltCard({ children, featured }: { children: React.ReactNode; featured?: boolean }) {
  const cardRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <div
      className={`skill-card${featured ? " featured" : ""}`}
      data-reveal="true"
      ref={cardRef}
    >
      {children}
    </div>
  );
}

export interface ResumeCardItem {
  id: string;
  tagEn: string;
  tagEs: string;
  titleEn: string;
  titleEs: string;
  iconUrl: string | null;
  itemsEn: string;
  itemsEs: string;
  isFeatured: boolean;
}

function parseCardItems(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function Resume({
  resumeUrl,
  cards = [],
}: {
  resumeUrl?: string;
  cards?: ResumeCardItem[];
}) {
  const { t, lang } = useApp();
  const revealRef = useScrollReveal<HTMLElement>();
  const pdfLink = resumeUrl || "/docs/Resume_Francisco_Pacheco_Mobile_Engineer.pdf";

  return (
    <section id="resume" className="section resume" ref={revealRef}>
      <div className="section-inner">
        <div className="section-head">
          <span className="section-num mono">04</span>
          <span className="section-tag mono">{t("s_resume_tag")}</span>
        </div>
        <div className="resume-grid">
          <div className="resume-copy">
            <h2 className="h-display" data-reveal="true">
              <span>{t("resume_h1")} </span>
              <span className="serif italic">{t("resume_h2")} </span>
              <span>{t("resume_h3")}</span>
            </h2>
            <p className="lede-sm" data-reveal="true">
              {t("resume_lede")}
            </p>
            <div className="resume-ctas" data-reveal="true">
              <a
                href={pdfLink}
                target="_blank"
                className="cta-primary"
                draggable="false"
              >
                <span className="cta-label">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>{t("resume_view")}</span>
                </span>
              </a>
              <a
                href={pdfLink}
                download="Resume_Francisco_Pacheco_Mobile_Engineer.pdf"
                className="cta-ghost"
                draggable="false"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>{t("resume_dl")}</span>
              </a>
            </div>
          </div>
          <div className="skills-grid">
            {cards.map((card) => {
              const tag = lang === "es" ? card.tagEs : card.tagEn;
              const title = lang === "es" ? card.titleEs : card.titleEn;
              const items = parseCardItems(lang === "es" ? card.itemsEs : card.itemsEn);
              return (
                <TiltCard key={card.id} featured={card.isFeatured}>
                  <div className="skill-head">
                    {card.iconUrl && <img src={card.iconUrl} alt={title} />}
                    <span>{tag}</span>
                  </div>
                  <h3 className="skill-title">{title}</h3>
                  <ul className="skill-list">
                    {items.map((item, idx) => (
                      <li key={`${card.id}-${idx}`}>{item}</li>
                    ))}
                  </ul>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
