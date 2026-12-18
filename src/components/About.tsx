"use client";

import React, { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useCanvasWave } from "../canvas/CanvasWave";

interface AboutSettings {
  ownerName?: string;
  statusEn?: string;
  bioEn?: string;
  location?: string;
}

export function About({ settings }: { settings?: AboutSettings | null }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useScrollReveal<HTMLElement>();

  const ownerName = settings?.ownerName || "Eze Joel";
  const statusDisplay = settings?.statusEn || "Open to work";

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
          <span className="section-tag mono">— ABOUT ME</span>
        </div>
        <div className="about-grid">
          <div className="about-copy">
            <h2 className="h-display" data-reveal="true">
              <span>I solve complex</span>
              <br />
              <span className="serif italic">domain</span>
              <span> — problems with clean</span>
              <br />
              <span>architecture.</span>
            </h2>
            <div className="about-body">
              <p data-reveal="true">
                {settings?.bioEn ? (
                  settings.bioEn
                ) : (
                  <>
                    Software Engineer focused on building maintainable systems with{" "}
                    <b>Clean Architecture</b>, strong domain boundaries, and purposeful UI.
                  </>
                )}
              </p>
              <p data-reveal="true">
                I start by understanding the <b>business rules and domain logic</b> behind a
                product—turning ambiguous requirements into modular, testable codebases that teams
                can scale with confidence.
              </p>
              <p data-reveal="true">
                From decoupling data and presentation layers to designing predictable state flows,
                I care about solving real user problems without accumulating technical debt.
              </p>
            </div>
          </div>
          <aside className="about-card" data-reveal="true">
            <div className="card-head">
              <div className="avatar-wrap">
                <div className="avatar">
                  <img src="/img/avatar.png" alt="Eze Joel" />
                </div>
              </div>
              <div>
                <div className="card-name">{ownerName}</div>
                <div className="card-role mono">Mobile SWE · Clean Architecture</div>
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
                  Hey! I&apos;m Joel<span className="dot-accent">.</span>
                </b>
              </span>
              I am a mobile software engineer from Nigeria who loves clean code, smooth animations, and shipping things that actually work.
              <br />
              <br />
            </p>
            <dl className="stat-list">
              <div className="stat">
                <dt>Location</dt>
                <dd>{settings?.location || "Lagos, Nigeria"}</dd>
              </div>
              <div className="stat">
                <dt>Stack</dt>
                <dd>PHP, JS, Dart, Go</dd>
              </div>
              <div className="stat">
                <dt>Focus</dt>
                <dd>Clean Arch &amp; Domain</dd>
              </div>
            </dl>
            <div className="card-pulls">
              <div className="pull">
                <span className="num">842+</span>
                <span className="lbl mono">Problem Solving</span>
              </div>
              <div className="pull">
                <span className="num">DDD</span>
                <span className="lbl mono">Domain Logic</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
