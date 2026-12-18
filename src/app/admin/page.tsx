import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Overview",
};

export default async function AdminDashboardPage() {
  const [
    totalProjects,
    publishedProjects,
    totalSkills,
    newMessages,
    mediaCount,
    recentProjects,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { status: "published" } }),
    prisma.skill.count(),
    prisma.contactSubmission.count({ where: { status: "new" } }),
    prisma.mediaAsset.count(),
    prisma.project.findMany({
      take: 4,
      orderBy: { updatedAt: "desc" },
    }),
    prisma.contactSubmission.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const stats = [
    { label: "Published Projects", value: publishedProjects, total: totalProjects, link: "/admin/projects" },
    { label: "Skills Active", value: totalSkills, link: "/admin/skills" },
    { label: "New Inquiries", value: newMessages, link: "/admin/messages" },
    { label: "Media Assets", value: mediaCount, link: "/admin/media" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
        <p className="text-[#8a8f98] mt-1">Status of your portfolio content and recent activities.</p>
      </div>

      {/* STATS TILES */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.link}
            className="p-5 rounded-2xl bg-[#111317] border border-[#1f222a] hover:border-[#3B82F6]/50 transition block group"
          >
            <p className="text-xs font-mono uppercase text-[#8a8f98]">{stat.label}</p>
            <p className="text-3xl font-bold mt-2 text-[#F4F5F0] group-hover:text-[#3B82F6] transition">
              {stat.value}
              {stat.total !== undefined && (
                <span className="text-xs font-normal text-[#8a8f98] ml-1">/ {stat.total}</span>
              )}
            </p>
          </Link>
        ))}
      </div>

      {/* QUICK ACTIONS */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg">Quick Actions</h3>
          <p className="text-xs text-[#8a8f98] mt-0.5">Jump directly to common tasks</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects/new"
            className="admin-btn admin-btn-primary"
          >
            + New Project
          </Link>
          <Link
            href="/admin/settings"
            className="admin-btn admin-btn-secondary"
          >
            Edit Settings & Bio
          </Link>
          <Link
            href="/admin/media"
            className="admin-btn admin-btn-secondary"
          >
            Upload Media
          </Link>
        </div>
      </div>

      {/* RECENT PROJECTS & MESSAGES GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RECENT PROJECTS */}
        <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Projects</h3>
            <Link href="/admin/projects" className="admin-btn admin-btn-xs admin-btn-secondary">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#090909] border border-[#1f222a]"
              >
                <div>
                  <p className="font-medium text-sm">{p.title}</p>
                  <p className="text-xs text-[#8a8f98] font-mono">/{p.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase ${
                      p.status === "published"
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                    }`}
                  >
                    {p.status}
                  </span>
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="admin-btn admin-btn-sm admin-btn-secondary"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RECENT INQUIRIES */}
        <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Inquiries</h3>
            <Link href="/admin/messages" className="admin-btn admin-btn-xs admin-btn-secondary">
              View all
            </Link>
          </div>
          {recentMessages.length === 0 ? (
            <div className="p-8 text-center text-[#8a8f98] text-sm">No inquiries received yet.</div>
          ) : (
            <div className="space-y-3">
              {recentMessages.map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-xl bg-[#090909] border border-[#1f222a] flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-sm">{m.name}</p>
                    <p className="text-xs text-[#8a8f98] truncate max-w-[200px]">{m.email}</p>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase ${
                      m.status === "new"
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        : "bg-white/5 text-white/50"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
