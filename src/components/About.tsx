"use client";

import React, { useRef } from "react";
import { useApp } from "../context/AppContext";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCanvasWave } from "../canvas/CanvasWave";

interface AboutSettings {
  ownerName?: string;
  statusEn?: string;
  statusEs?: string;
}

export function About({ settings }: { settings?: AboutSettings | null }) {
  const { t, lang } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useScrollReveal<HTMLElement>();

  const ownerName = settings?.ownerName || "Francisco Pacheco";
  const statusDisplay =
    (lang === "es" ? settings?.statusEs : settings?.statusEn) || t("about_status");

  useCanvasWave(canvasRef, sectionRef);

  return (
    <section
      id="about"
      className="section about"
      ref={(el) => {
        sectionRef.current = el;
        revealRef.current = el;
      }}
    >
      <canvas id="about-canvas" ref={canvasRef} />
      <div className="section-inner">
        <div className="section-head">
          <span className="section-num mono" style={{ fontSize: "17px" }}>
            01
          </span>
          <span className="section-tag mono">{t("s_about_tag")}</span>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <h2 className="h-display" data-reveal="true">
              <span>{t("about_h1")}</span>
              <br />
              <span className="serif italic">{t("about_h2")}</span>
              <span> {t("about_h3")}</span>
              <br />
              <span>{t("about_h4")}</span>
            </h2>
            <div className="about-body">
              <p data-reveal="true" dangerouslySetInnerHTML={{ __html: t("about_p1") }} />
              <p data-reveal="true" dangerouslySetInnerHTML={{ __html: t("about_p2") }} />
              <p data-reveal="true" dangerouslySetInnerHTML={{ __html: t("about_p3") }} />
            </div>
          </div>
          <aside className="about-card" data-reveal="true">
            <div className="card-head">
              <div className="avatar-wrap">
                <div className="avatar">
                  <img src="/img/avatar.png" alt="Francisco Pacheco" />
                </div>
              </div>
              <div>
                <div className="card-name">{ownerName}</div>
                <div className="card-role mono">{t("about_card_role")}</div>
                <div className="status-pill">
                  <span className="pulse-dot" />
                  <span>{statusDisplay}</span>
                </div>
              </div>
            </div>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                lineHeight: 1.55,
                margin: "0 0 18px",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "12px",
                }}
              >
                <img
                  src="/external-emojis/waving-hand.png"
                  alt="👋"
                  style={{ width: "32px", height: "32px" }}
                />
                <b>
                  Hey! I&apos;m Pach<span className="dot-accent">.</span>
                </b>
              </span>
              I am a mobile software engineer from Málaga who loves clean code, smooth animations, and shipping things that actually work.
              <br />
              <br />
              Currently, I work as an Android Developer at Viewnext (IBM Group), focused on enterprise-grade architectures and transitioning to Kotlin Multiplatform (KMP).
            </p>
            <dl className="stat-list">
              <div className="stat">
                <dt>{t("about_loc_label")}</dt>
                <dd>Málaga, ES</dd>
              </div>
              <div className="stat">
                <dt>Stack</dt>
                <dd>100% Kotlin</dd>
              </div>
              <div className="stat">
                <dt>{t("about_exp_label")}</dt>
                <dd>{t("about_exp_val")}</dd>
              </div>
            </dl>
            <div className="card-pulls">
              <div className="pull">
                <span className="num">842+</span>
                <span className="lbl mono">{t("about_pull1")}</span>
              </div>
              <div className="pull">
                <span className="num">KMP</span>
                <span className="lbl mono">{t("about_pull2")}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
