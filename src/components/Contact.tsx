"use client";

import React, { useState, useRef } from "react";
import { useApp } from "../context/AppContext";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCanvasWave } from "../canvas/CanvasWave";
import { useMagnetic } from "../hooks/useMagnetic";

interface ContactSettings {
  email?: string;
  copyright?: string;
}

interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
  label: string;
}

export function Contact({
  settings,
  dynamicSocialLinks,
}: {
  settings?: ContactSettings | null;
  dynamicSocialLinks?: SocialLinkItem[];
}) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useScrollReveal<HTMLElement>();

  const emailRef = useMagnetic(0.35);
  const ghRef = useMagnetic(0.35);
  const liRef = useMagnetic(0.35);

  const contactEmail = settings?.email || "franciscopachecojob@gmail.com";
  const copyrightText = settings?.copyright || "© 2026 · FRANCISCO PACHECO · MÁLAGA";

  useCanvasWave(canvasRef, sectionRef);

  const handleCopyEmail = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(contactEmail);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section
      id="contact"
      className="section contact"
      ref={(el) => {
        sectionRef.current = el;
        
        revealRef.current = el;
      }}
    >
      <canvas id="contact-canvas" className="section-canvas" ref={canvasRef} />
      <div className="section-inner">
        <div className="contact-main">
          <div className="section-head">
            <span className="section-num mono">05</span>
            <span className="section-tag mono">{t("s_contact_tag")}</span>
          </div>
          <div className="contact-wrap">
            <h2 className="mega-display" data-reveal="true">
              <span className="mega-line">{t("contact_h1")}</span>
              <span className="mega-line serif italic">{t("contact_h2")}</span>
              <span className="mega-line">{t("contact_h3")}</span>
            </h2>
            <a
              className="email-cta"
              ref={emailRef}
              draggable="false"
              href={`mailto:${contactEmail}`}
              onClick={handleCopyEmail}
            >
              <span className="em-arrow">↗</span>
              <span className="em-text">{contactEmail}</span>
              <span className="em-copy">{copied ? "✓ copied" : t("copy")}</span>
            </a>
            <div className="social-row">
              {dynamicSocialLinks && dynamicSocialLinks.length > 0 ? (
                dynamicSocialLinks.map((item, idx) => (
                  <a
                    key={item.id}
                    className="social"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable="false"
                  >
                    <span className="mono">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item.label}</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3H4M9 3V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                ))
              ) : (
                <>
                  <a
                    className="social"
                    ref={ghRef}
                    href="https://github.com/pach24"
                    target="_blank"
                    rel="noopener"
                    draggable="false"
                  >
                    <span className="mono">01</span>
                    <span>GitHub</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3H4M9 3V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                  <a
                    className="social"
                    ref={liRef}
                    href="https://www.linkedin.com/in/franciscopachecogomez/"
                    target="_blank"
                    rel="noopener"
                    draggable="false"
                  >
                    <span className="mono">02</span>
                    <span>LinkedIn</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M3 9L9 3H4M9 3V8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
        <footer className="foot">
          <div className="foot-inner">
            <span className="mono">{copyrightText}</span>
            <span className="mono">
              <span className="dot-accent">v3.0</span> — BUILT WITH{" "}
              <span className="dot-accent">
                <b>KOTLIN</b>
              </span>{" "}
              IN MIND
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
