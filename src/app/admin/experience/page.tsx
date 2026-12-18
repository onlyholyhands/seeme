import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export const metadata: Metadata = {
  title: "Experience",
};

export default async function AdminExperiencePage() {
  const experiences = await prisma.experience.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const serialized = experiences.map((exp) => ({
    id: exp.id,
    type: exp.type,
    roleEn: exp.roleEn,
    roleEs: exp.roleEs,
    company: exp.company,
    location: exp.location,
    startDate: exp.startDate,
    endDate: exp.endDate,
    isCurrent: exp.isCurrent,
    descEn: exp.descEn,
    descEs: exp.descEs,
    pointsEn: exp.pointsEn,
    pointsEs: exp.pointsEs,
    tags: exp.tags,
    sortOrder: exp.sortOrder,
    isPublished: exp.isPublished,
    notifTitle: exp.notifTitle,
    notifContent: exp.notifContent,
    notifApp: exp.notifApp,
    notifLink: exp.notifLink,
    notifLinkText: exp.notifLinkText,
  }));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Experience & Timeline</h1>
          <p className="text-sm text-[#8a8f98] mt-1">
            Manage professional work history, education, and mobile push notification popovers.
          </p>
        </div>
      </div>

      <ExperienceManager experiences={serialized} />
    </div>
  );
}
