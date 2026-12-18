import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { ProjectForm } from "@/components/admin/ProjectForm";

export const metadata: Metadata = {
  title: "New Project",
};

export default async function NewProjectPage() {
  const skills = await prisma.skill.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true, category: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Project</h1>
        <p className="text-[#8a8f98] mt-1">Add a new work case study to your portfolio.</p>
      </div>

      <ProjectForm allSkills={skills} />
    </div>
  );
}
