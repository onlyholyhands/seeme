"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartBarDuotone,
  BriefcaseDuotone,
  LightningDuotone,
  HourglassDuotone,
  LinkDuotone,
  ImageDuotone,
  EnvelopeSimpleDuotone,
  GearSixDuotone,
  SignOutDuotone,
  CaretLeftDuotone,
  CaretRightDuotone,
} from "./PhosphorIcons";

interface NavLinkItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navLinks: NavLinkItem[] = [
  { href: "/admin", label: "Overview", icon: ChartBarDuotone },
  { href: "/admin/projects", label: "Projects", icon: BriefcaseDuotone },
  { href: "/admin/skills", label: "Skills", icon: LightningDuotone },
  { href: "/admin/resume", label: "Resume Cards", icon: BriefcaseDuotone },
  { href: "/admin/experience", label: "Experience", icon: HourglassDuotone },
  { href: "/admin/social-links", label: "Social Links", icon: LinkDuotone },
  { href: "/admin/media", label: "Media Library", icon: ImageDuotone },
  { href: "/admin/messages", label: "Messages", icon: EnvelopeSimpleDuotone },
  { href: "/admin/settings", label: "Settings", icon: GearSixDuotone },
];

export function AdminSidebar({
  logoutAction,
}: {
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Restore collapse preference from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("pach_sidebar_collapsed");
        if (saved === "true") {
          setIsCollapsed(true);
        }
      } catch {
        // localStorage may not be available in private mode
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

  return (
    <aside
      className={`admin-sidebar ${
        isCollapsed ? "collapsed" : ""
      } bg-[#0d0f13] border-b md:border-b-0 md:border-r border-[#1f222a] p-4 md:p-5 flex flex-col justify-between shrink-0`}
      style={{
        width: isCollapsed ? 76 : 256,
        minWidth: isCollapsed ? 76 : 256,
        maxWidth: isCollapsed ? 76 : 256,
      }}
    >
      <div>
        {/* BRAND / LOGO */}
        <div
          className={`pb-5 border-b border-[#1f222a] flex items-center ${
            isCollapsed ? "md:justify-center" : "justify-start"
          }`}
        >
          <Link
            href="/admin"
            className="flex items-center gap-2.5 font-bold"
            title="Pach CMS Overview"
          >
            <span className="w-8 h-8 rounded-lg bg-[#3B82F6] flex items-center justify-center text-xs text-white font-mono shadow-sm shrink-0">
              FP
            </span>
            {!isCollapsed && (
              <span className="tracking-tight text-lg text-[#F4F5F0] truncate">
                Pach CMS
              </span>
            )}
          </Link>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="mt-5 flex flex-col gap-1.5">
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
                  isCollapsed
                    ? "md:justify-center px-2 py-2.5"
                    : "gap-3 px-3.5 py-2.5"
                } rounded-xl text-sm font-medium transition group ${
                  isActive
                    ? "bg-[#3B82F6]/15 text-[#3B82F6]"
                    : "text-[#8a8f98] hover:text-[#F4F5F0] hover:bg-[#ffffff08]"
                }`}
              >
                <span
                  className={`shrink-0 transition-colors ${
                    isActive
                      ? "text-[#3B82F6]"
                      : "text-[#8a8f98] group-hover:text-[#F4F5F0]"
                  }`}
                >
                  <Icon size={18} />
                </span>
                {!isCollapsed && <span className="truncate">{link.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="pt-4 border-t border-[#1f222a] mt-6 md:mt-0">
        {!isCollapsed ? (
          <div className="flex items-center justify-between">
            {/* Left: Logout */}
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 text-xs px-3 py-2 rounded-xl text-[#8a8f98] hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                title="Logout"
              >
                <SignOutDuotone size={16} />
                <span className="font-medium">Logout</span>
              </button>
            </form>

            {/* Right: Collapse toggle icon button */}
            <button
              type="button"
              onClick={toggleCollapse}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#8a8f98] hover:text-[#F4F5F0] hover:bg-[#ffffff0a] border border-transparent hover:border-[#ffffff10] transition cursor-pointer"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <CaretLeftDuotone size={18} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            {/* Collapsed Logout */}
            <form action={logoutAction} className="w-full flex justify-center">
              <button
                type="submit"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[#8a8f98] hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                title="Logout"
                aria-label="Logout"
              >
                <SignOutDuotone size={18} />
              </button>
            </form>

            {/* Collapsed Expand toggle icon button */}
            <button
              type="button"
              onClick={toggleCollapse}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-[#8a8f98] hover:text-[#F4F5F0] hover:bg-[#ffffff0a] border border-transparent hover:border-[#ffffff10] transition cursor-pointer"
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <CaretRightDuotone size={18} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
