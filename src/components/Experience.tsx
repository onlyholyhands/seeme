"use client";

import React, { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface NotifProps {
  appName: string;
  title: string;
  content: string;
  time: string;
  link?: string;
  linkText?: string;
  visible: boolean;
}

function NotificationCard({
  appName,
  title,
  content,
  time,
  link,
  linkText,
  visible,
}: NotifProps) {
  return (
    <div className={`mobile-notification${visible ? " visible" : ""}`}>
      <div className="notif-header">
        <div className="notif-app">
          <div className="notif-icon">
            <img src="/img/logo/fp.png" alt="FP" />
          </div>
          <span className="notif-app-name">{appName}</span>
        </div>
        <span className="notif-time">{time}</span>
      </div>
      <div className="notif-title" dangerouslySetInnerHTML={{ __html: title }} />
      <div className="notif-content" dangerouslySetInnerHTML={{ __html: content }} />
      {link && (
        <a className="notif-link" href={link} target="_blank" rel="noopener">
          {linkText}
        </a>
      )}
    </div>
  );
}

interface TimelineItemProps {
  children: React.ReactNode;
  notif?: {
    app: string;
    title: string;
    content: string;
    link?: string;
    linkText?: string;
  };
}

function TimelineItemWithNotif({ children, notif }: TimelineItemProps) {
  const [visible, setVisible] = useState(false);
  const itemRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setTimeout(() => {
            setVisible(entry.isIntersecting);
          }, 200);
        });
      },
      { threshold: 0.2, rootMargin: "-20% 0px -20% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li className="t-item" data-reveal="true" ref={itemRef}>
      {notif && (
        <NotificationCard
          appName={notif.app}
          title={notif.title}
          content={notif.content}
          time="2s ago"
          link={notif.link}
          linkText={notif.linkText}
          visible={visible}
        />
      )}
      {children}
    </li>
  );
}

function CollapsibleInternship() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className={`collapsible-job${expanded ? " expanded" : ""}`}
      style={{
        marginTop: 32,
        paddingTop: 24,
        borderTop: "1px dashed var(--line)",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -44,
          top: 12,
          width: 24,
          height: 24,
          borderLeft: "1px solid",
          borderBottom: "1px solid",
          borderBottomLeftRadius: 12,
          borderImage: "linear-gradient(to bottom, transparent, var(--line-2)) 1",
        }}
      />
      <div
        className="collapsible-trigger"
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}
        onClick={() => setExpanded((r) => !r)}
      >
        <div className="t-role" style={{ fontSize: 18 }}>
          Android Developer Internship
        </div>
        <svg
          className="chevron"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      <div className="t-year mono" style={{ fontSize: 10, marginBottom: 12 }}>
        2025
      </div>
      <div className="collapsible-content">
        <ul className="t-points" style={{ fontSize: 14 }}>
          <li>Immersed in production software workflows and team delivery cycles.</li>
          <li>Translated product requirements into MVVM modules and RESTful integrations.</li>
          <li>Participated in agile reviews and architecture discussions with senior engineers.</li>
          <li>Built disciplined habits around SOLID principles, testing, and Git flow.</li>
        </ul>
        <div className="t-tags" style={{ marginTop: 16 }}>
          <span>Git</span>
          <span>Agile Methodologies</span>
          <span>MVVM</span>
          <span>REST API</span>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <section id="experience" className="section experience" ref={revealRef}>
      <div className="section-inner">
        <div className="section-head">
          <span className="section-num mono">02</span>
          <span className="section-tag mono">— EXPERIENCE</span>
        </div>
        <h2 className="h-display" data-reveal="true">
          <span>Where I&apos;ve been </span>
          <span className="serif italic">solving </span>
          <span>problems.</span>
        </h2>
        <div className="exp-subsection">
          <h3 className="sub-h mono">{"// WORK EXPERIENCE"}</h3>
          <ol className="timeline">
            <TimelineItemWithNotif
              notif={{
                app: "Milestone",
                title: "First App Shipped! 🚀",
                content: "Enterprise module is officially live in production.",
                link: "#",
                linkText: "View Repo on GitHub",
              }}
            >
              <div className="t-year mono">JAN 2026 — MAY 2026</div>
              <div className="t-bar">
                <span className="t-dot" />
              </div>
              <div className="t-body">
                <div className="t-role">Android Developer</div>
                <div className="t-company">
                  Viewnext <span className="muted">· IBM Group</span>{" "}
                  <span className="chip">Málaga</span>
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--muted)",
                    lineHeight: 1.55,
                    margin: "12px 0 16px",
                  }}
                >
                  Engineered maintainable Android solutions aligned with enterprise domain rules
                  and agile delivery standards.
                </p>
                <ul className="t-points">
                  <li>
                    <b>Domain &amp; Architecture:</b> Applied Clean Architecture across multi-module
                    boundaries to isolate business logic from framework details.
                  </li>
                  <li>
                    <b>Reactive UI:</b> Built state-driven interfaces with Jetpack Compose, custom
                    navigation, and predictable unidirectional data flow.
                  </li>
                  <li>
                    <b>Data Strategy:</b> Orchestrated asynchronous streams with Coroutines and
                    Flow, pairing Room local caching with Retrofit APIs.
                  </li>
                </ul>
                <div className="t-tags" style={{ marginTop: 16 }}>
                  <span>Kotlin</span>
                  <span>Clean Architecture</span>
                  <span>Unit Testing</span>
                  <span>Jetpack Compose</span>
                  <span>Mockk</span>
                </div>
                <CollapsibleInternship />
              </div>
            </TimelineItemWithNotif>

            <TimelineItemWithNotif
              notif={{
                app: "DevOps Lab",
                title: "Pipeline Green ✅",
                content: "100 consecutive successful builds in automated CI.",
              }}
            >
              <div className="t-year mono">2025</div>
              <div className="t-bar">
                <span className="t-dot" />
              </div>
              <div className="t-body">
                <div className="t-role">Mobile DevOps &amp; Infrastructure Lab</div>
                <div className="t-company">Personal Project</div>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--muted)",
                    lineHeight: 1.55,
                    margin: "12px 0 16px",
                  }}
                >
                  <b>Description:</b> Built an automated build-and-release environment simulating
                  production mobile delivery pipelines.
                </p>
                <ul className="t-points">
                  <li>Configured Linux VMs to host CI runners and artifact repositories.</li>
                  <li>Orchestrated Jenkins pipelines triggered by Git hooks for automated checks and APK builds.</li>
                  <li style={{ marginTop: 8 }}>
                    <b>Achievements:</b> Automated the full build-test-deploy loop with Jenkins and Docker.
                  </li>
                  <li>Eliminated manual setup drift by scripting server provisioning in Bash.</li>
                  <li>Implemented centralized logging to surface build failures quickly.</li>
                </ul>
                <div className="t-tags" style={{ marginTop: 16 }}>
                  <span>Jenkins</span>
                  <span>Docker</span>
                  <span>Linux</span>
                  <span>Bash Scripting</span>
                  <span>Fastlane</span>
                </div>
              </div>
            </TimelineItemWithNotif>
          </ol>
        </div>

        <div className="exp-subsection" style={{ marginTop: 80 }}>
          <h3 className="sub-h mono">{"// EDUCATION"}</h3>
          <ol className="timeline">
            <TimelineItemWithNotif
              notif={{
                app: "Achievement",
                title: "DAM Degree Unlocked! 🎓",
                content: "Final Project graded 10/10.",
                link: "#",
                linkText: "View Final Project",
              }}
            >
              <div className="t-year mono">2026</div>
              <div className="t-bar">
                <span className="t-dot" />
              </div>
              <div className="t-body">
                <div className="t-role">Multiplatform App Development (DAM)</div>
                <div className="t-company">
                  Higher Tech Education <span className="chip">Degree</span>
                </div>
                <ul className="t-points" style={{ marginTop: 14 }}>
                  <li>Focused on software engineering fundamentals, domain modeling, and multiplatform architecture.</li>
                  <li>Delivered intensive native projects in Kotlin (Android) and Swift (iOS).</li>
                </ul>
                <div className="t-tags" style={{ marginTop: 16 }}>
                  <span>Kotlin</span>
                  <span>Swift</span>
                  <span>Java</span>
                  <span>SQL</span>
                  <span>Software Engineering</span>
                </div>
              </div>
            </TimelineItemWithNotif>
          </ol>
        </div>
      </div>
    </section>
  );
}
