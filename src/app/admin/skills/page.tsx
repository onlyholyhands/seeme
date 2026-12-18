import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { SkillsManager } from "@/components/admin/SkillsManager";

export const metadata: Metadata = {
  title: "Skills",
};

export default async function AdminSkillsPage() {
  const [skills, skillIcons] = await Promise.all([
    prisma.skill.findMany({
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
    }),
    prisma.mediaAsset.findMany({
      where: { kind: "skill-icon" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        originalName: true,
        url: true,
        altText: true,
      },
    }),
  ]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Skills & Tech Stack</h1>
          <p className="text-sm text-[#8a8f98] mt-1">
            Manage technical proficiencies, assign skill icons, and choose which skills are displayed.
          </p>
        </div>
      </div>

      <SkillsManager skills={skills} skillIcons={skillIcons} />
    </div>
  );
}
