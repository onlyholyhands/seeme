import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProjectForm } from "@/components/admin/ProjectForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    select: { title: true },
  });
  return {
    title: project ? `Edit ${project.title}` : "Edit Project",
  };
}

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, skills] = await Promise.all([
    prisma.project.findUnique({
      where: { id },
      include: {
        skills: true,
      },
    }),
    prisma.skill.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, category: true },
    }),
  ]);

  if (!project) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Edit Project</h1>
        <p className="text-[#8a8f98] mt-1">Update case study details, stack, and outcomes.</p>
      </div>

      <ProjectForm initialData={project} allSkills={skills} />
    </div>
  );
}
