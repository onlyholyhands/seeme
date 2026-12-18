import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteProjectAction } from "@/lib/actions";
import { ActionButton } from "@/components/admin/ActionButton";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      skills: {
        include: { skill: true },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-[#8a8f98] mt-1">Manage, reorder, and publish your portfolio work.</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="admin-btn admin-btn-primary"
        >
          + New Project
        </Link>
      </div>

      {/* MOBILE CARD LIST */}
      <div className="md:hidden space-y-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-4 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {project.coverImage ? (
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-14 h-10 rounded-lg object-cover bg-black shrink-0 border border-white/10"
                />
              ) : (
                <div className="w-14 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs shrink-0">
                  📁
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#F4F5F0] truncate">{project.title}</p>
                <p className="text-xs text-[#8a8f98] font-mono truncate">
                  /{project.slug} · {project.category} · #{project.sortOrder}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1f222a]">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span
                  className={
                    project.status === "published"
                      ? "text-green-400 uppercase"
                      : project.status === "draft"
                      ? "text-yellow-400 uppercase"
                      : "text-white/50 uppercase"
                  }
                >
                  {project.status}
                </span>
                {project.isFeatured && <span className="text-[#3B82F6]">· Featured</span>}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  className="admin-btn admin-btn-sm admin-btn-secondary"
                  title="Preview public page"
                >
                  ↗
                </Link>
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="admin-btn admin-btn-sm admin-btn-secondary"
                >
                  Edit
                </Link>
                <ActionButton
                  action={deleteProjectAction.bind(null, project.id)}
                  label="Delete"
                  pendingLabel="..."
                  successMessage={`Deleted "${project.title}".`}
                  errorMessage="Failed to delete project."
                  variant="danger"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block rounded-2xl bg-[#111317] border border-[#1f222a] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0d0f13] text-xs font-mono uppercase text-[#8a8f98] border-b border-[#1f222a]">
              <tr>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Featured</th>
                <th className="px-6 py-4">Order</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f222a]">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-[#ffffff04] transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="w-12 h-8 rounded-lg object-cover bg-black shrink-0 border border-white/10"
                        />
                      ) : (
                        <div className="w-12 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-xs">
                          📁
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-[#F4F5F0]">{project.title}</p>
                        <p className="text-xs text-[#8a8f98] font-mono">/{project.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#8a8f98]">{project.category}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-[10px] px-2.5 py-1 rounded-full font-mono uppercase ${
                        project.status === "published"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : project.status === "draft"
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-white/5 text-white/50"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {project.isFeatured ? (
                      <span className="text-xs text-[#3B82F6]">★ Yes</span>
                    ) : (
                      <span className="text-xs text-[#8a8f98]">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">{project.sortOrder}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        target="_blank"
                        className="admin-btn admin-btn-sm admin-btn-secondary"
                        title="Preview public page"
                      >
                        ↗
                      </Link>
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="admin-btn admin-btn-sm admin-btn-secondary"
                      >
                        Edit
                      </Link>
                      <ActionButton
                        action={deleteProjectAction.bind(null, project.id)}
                        label="Delete"
                        pendingLabel="..."
                        successMessage={`Deleted "${project.title}".`}
                        errorMessage="Failed to delete project."
                        variant="danger"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
