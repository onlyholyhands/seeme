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
    experienceCount,
    recentProjects,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { status: "published" } }),
    prisma.skill.count(),
    prisma.contactSubmission.count({ where: { status: "new" } }),
    prisma.experience.count({ where: { isPublished: true } }),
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
    {
      label: "Published projects",
      value: publishedProjects,
      total: totalProjects,
      link: "/admin/projects",
    },
    { label: "Active skills", value: totalSkills, link: "/admin/skills" },
    { label: "Experience entries", value: experienceCount, link: "/admin/experience" },
    { label: "Unread messages", value: newMessages, link: "/admin/messages" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-hairline pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Overview
          </h1>
          <p className="text-sm text-muted mt-1">
            Portfolio content, active entries, and incoming inquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/admin/projects/new" className="admin-btn admin-btn-primary">
            New project
          </Link>
          <Link href="/admin/settings" className="admin-btn admin-btn-secondary">
            Site settings
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.link}
            className="p-5 rounded-xl bg-paper border border-hairline hover:border-accent/50 transition block"
          >
            <p className="text-xs font-medium text-muted">{stat.label}</p>
            <p className="text-2xl font-semibold mt-2 text-ink">
              {stat.value}
              {stat.total !== undefined && (
                <span className="text-xs font-normal text-muted ml-1">
                  / {stat.total}
                </span>
              )}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-paper border border-hairline">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-ink">Recent projects</h2>
            <Link href="/admin/projects" className="admin-btn admin-btn-xs admin-btn-secondary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-hairline">
            {recentProjects.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-sm text-ink">{p.title}</p>
                  <p className="text-xs text-muted font-mono">/{p.slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-medium ${
                      p.status === "published" ? "text-accent" : "text-muted"
                    }`}
                  >
                    {p.status === "published" ? "Published" : "Draft"}
                  </span>
                  <Link
                    href={`/admin/projects/${p.id}`}
                    className="admin-btn admin-btn-xs admin-btn-secondary"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
            {recentProjects.length === 0 && (
              <p className="text-sm text-muted py-4">No projects added yet.</p>
            )}
          </div>
        </div>

        <div className="p-6 rounded-xl bg-paper border border-hairline">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-ink">Recent messages</h2>
            <Link href="/admin/messages" className="admin-btn admin-btn-xs admin-btn-secondary">
              View all
            </Link>
          </div>
          <div className="divide-y divide-hairline">
            {recentMessages.map((msg) => (
              <div key={msg.id} className="py-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm text-ink">{msg.name}</p>
                  <span
                    className={`text-xs font-medium ${
                      msg.status === "new" ? "text-accent" : "text-muted"
                    }`}
                  >
                    {msg.status === "new" ? "Unread" : "Read"}
                  </span>
                </div>
                <p className="text-xs text-muted mt-0.5">{msg.email}</p>
                <p className="text-xs text-muted mt-1.5 line-clamp-2">{msg.message}</p>
              </div>
            ))}
            {recentMessages.length === 0 && (
              <p className="text-sm text-muted py-4">No messages received yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
