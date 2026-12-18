"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
];

export function Navbar({ ownerName }: { ownerName: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const ids = ["top", "about", "products", "projects", "experience", "resume", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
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

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? "border-hairline bg-canvas/85"
          : "border-transparent bg-canvas/60"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-2 items-center px-6 md:grid-cols-[auto_1fr_auto] lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 justify-self-start text-base font-semibold tracking-tight text-ink whitespace-nowrap"
        >
          <Image
            src="/img/logo/Logo_with_letters_EOJ_fb15ab21.png"
            alt="EOJ Logo"
            width={28}
            height={28}
            className="h-7 w-7 rounded-[6px] object-contain"
          />
          <span>{ownerName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden justify-self-center items-center gap-1.5 rounded-full border border-hairline bg-paper/85 p-1.5 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-4 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? "text-accent" : "text-muted hover:text-ink"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 ${
                    isActive ? "w-5" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden justify-self-end md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[13px] font-medium text-accent-ink transition-transform duration-200 hover:scale-[1.04] hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 justify-self-end items-center justify-center rounded-full border border-hairline bg-paper text-ink md:hidden"
        >
          {open ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
        </button>
      </div>

      {open && (
        <div className="border-b border-hairline bg-canvas px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-muted hover:text-ink"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-9 items-center justify-center rounded-full bg-accent px-4 text-sm font-medium text-accent-ink hover:bg-accent-hover"
            >
              Let&apos;s talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
