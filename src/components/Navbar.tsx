"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export function Navbar() {
  const { lang, toggleLang, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "experience", "projects", "resume", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t("nav_about") },
    { href: "#experience", label: t("nav_experience") },
    { href: "#projects", label: t("nav_projects") },
    { href: "#resume", label: t("nav_resume") },
    { href: "#contact", label: t("nav_contact") },
  ];

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href="#hero" draggable="false">
        <div className="brand-mark">
          <img src="/img/logo/fp.png" alt="FP Logo" />
        </div>
        <span className="brand-name">
          Pach<span className="dot">.</span>
        </span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            draggable="false"
            className={activeSection === href.slice(1) ? "active" : ""}
          >
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="nav-right">
        <button className="lang" aria-label="Toggle language" onClick={toggleLang}>
          <span data-active={lang === "en" ? "true" : "false"}>EN</span>
          <span className="sep" data-active="false">
            /
          </span>
          <span data-active={lang === "es" ? "true" : "false"}>ES</span>
        </button>
        <a href="#contact" className="cta-sm" draggable="false">
          <span>Let&apos;s talk</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M3 11L11 3M11 3H5M11 3V9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}
