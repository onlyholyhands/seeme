"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowSquareOut,
  Briefcase,
  CaretLeft,
  CaretRight,
  ChartBar,
  Clock,
  EnvelopeSimple,
  GearSix,
  Image as ImageIcon,
  Lightning,
  Link as LinkIcon,
  List,
  SignOut,
  X,
} from "@phosphor-icons/react";

interface NavLinkItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navLinks: NavLinkItem[] = [
  { href: "/admin", label: "Overview", icon: ChartBar },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/experience", label: "Experience", icon: Clock },
  { href: "/admin/skills", label: "Skills", icon: Lightning },
  { href: "/admin/social-links", label: "Social Links", icon: LinkIcon },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/messages", label: "Messages", icon: EnvelopeSimple },
  { href: "/admin/settings", label: "Settings", icon: GearSix },
];

export function AdminSidebar({
  logoutAction,
}: {
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("pach_sidebar_collapsed");
        if (saved === "true") setIsCollapsed(true);
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("pach_sidebar_collapsed", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const activeLink =
    navLinks.find((link) =>
      link.href === "/admin"
        ? pathname === "/admin"
        : pathname === link.href || pathname?.startsWith(link.href + "/")
    ) || navLinks[0];

  return (
    <aside
      className={`admin-sidebar ${
        isCollapsed ? "collapsed" : ""
      } bg-surface border-b md:border-b-0 md:border-r border-hairline px-4 py-3 md:p-5 flex flex-col justify-between shrink-0`}
    >
      <div className="md:hidden">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/admin"
            className="flex items-center gap-2 font-semibold text-sm text-ink min-w-0"
          >
            <Image
              src="/img/logo/Logo_with_letters_EOJ_fb15ab21.png"
              alt="EOJ Logo"
              width={24}
              height={24}
              className="h-6 w-6 rounded-[5px] object-contain shrink-0"
            />
            <div className="min-w-0">
              <span className="block truncate">Eze Joel CMS</span>
              <span className="block text-xs font-normal text-muted truncate">
                {activeLink.label}
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-paper text-ink"
          >
            {mobileOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-3 pt-3 border-t border-hairline space-y-3">
            <nav className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive =
                  link.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === link.href || pathname?.startsWith(link.href + "/");

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition ${
                      isActive
                        ? "bg-accent text-accent-ink"
                        : "text-muted hover:text-ink bg-paper border border-hairline"
                    }`}
                  >
                    <Icon size={15} className="shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 pt-2 border-t border-hairline">
              <Link
                href="/"
                target="_blank"
                className="admin-btn admin-btn-sm admin-btn-secondary flex-1"
              >
                <span>View site</span>
                <ArrowSquareOut size={14} />
              </Link>
              <form action={logoutAction} className="flex-1">
                <button type="submit" className="admin-btn admin-btn-sm admin-btn-danger w-full">
                  Sign out
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <div className="hidden md:flex flex-col flex-1 min-h-0">
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "justify-between"
          } mb-6`}
        >
          <Link
            href="/admin"
            className="flex items-center gap-2 font-semibold text-sm text-ink min-w-0"
            title="Portfolio CMS Overview"
          >
            <Image
              src="/img/logo/Logo_with_letters_EOJ_fb15ab21.png"
              alt="EOJ Logo"
              width={24}
              height={24}
              className="h-6 w-6 rounded-[5px] object-contain shrink-0"
            />
            {!isCollapsed && <span className="truncate">Eze Joel CMS</span>}
          </Link>

          {!isCollapsed && (
            <button
              type="button"
              onClick={toggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-paper transition"
            >
              <CaretLeft size={16} />
            </button>
          )}
        </div>

        {isCollapsed && (
          <button
            type="button"
            onClick={toggleCollapse}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="mx-auto mb-5 p-1.5 rounded-lg text-muted hover:text-ink hover:bg-paper transition"
          >
            <CaretRight size={16} />
          </button>
        )}

        <nav className="space-y-1 flex-1 overflow-y-auto pr-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname === link.href || pathname?.startsWith(link.href + "/");

            return (
              <Link
                key={link.href}
                href={link.href}
                title={isCollapsed ? link.label : undefined}
                className={`flex items-center ${
                  isCollapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-2"
                } rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-accent text-accent-ink"
                    : "text-muted hover:text-ink hover:bg-paper"
                }`}
              >
                <Icon size={17} className="shrink-0" />
                {!isCollapsed && <span className="truncate">{link.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="pt-4 mt-4 border-t border-hairline space-y-1">
          <Link
            href="/"
            target="_blank"
            title={isCollapsed ? "View public site" : undefined}
            className={`flex items-center ${
              isCollapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-2"
            } rounded-lg text-sm text-muted hover:text-ink hover:bg-paper transition`}
          >
            <ArrowSquareOut size={16} className="shrink-0" />
            {!isCollapsed && <span className="truncate">View site</span>}
          </Link>

          <form action={logoutAction}>
            <button
              type="submit"
              title={isCollapsed ? "Sign out" : undefined}
              className={`w-full flex items-center ${
                isCollapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-2"
              } rounded-lg text-sm text-[#9e2a2b] hover:bg-[#fdf2f2] transition cursor-pointer`}
            >
              <SignOut size={16} className="shrink-0" />
              {!isCollapsed && <span className="truncate">Sign out</span>}
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
