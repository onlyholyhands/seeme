import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { ResumeCardsManager } from "@/components/admin/ResumeCardsManager";

export const metadata: Metadata = {
  title: "Resume Cards",
};

export default async function AdminResumePage() {
  const cards = await prisma.resumeCard.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Resume Cards</h1>
          <p className="text-sm text-[#8a8f98] mt-1">
            Manage the overview cards (Core Stack, Automation, Credentials) shown in the Resume section.
          </p>
        </div>
      </div>

      <ResumeCardsManager cards={cards} />
    </div>
  );
}
