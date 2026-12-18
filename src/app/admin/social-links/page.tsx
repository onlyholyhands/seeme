import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { SocialLinksManager } from "@/components/admin/SocialLinksManager";

export const metadata: Metadata = {
  title: "Social Links",
};

export default async function AdminSocialLinksPage() {
  const links = await prisma.socialLink.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Social & Profile Links</h1>
        <p className="text-sm text-[#8a8f98] mt-1">
          Configure external profiles (GitHub, LinkedIn, Email, etc.) displayed in the portfolio footer.
        </p>
      </div>

      <SocialLinksManager links={links} />
    </div>
  );
}
