import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { MediaGalleryClient } from "@/components/admin/MediaGalleryClient";

export const metadata: Metadata = {
  title: "Media Library",
};

export default async function AdminMediaPage() {
  const [assets, skills] = await Promise.all([
    prisma.mediaAsset.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.skill.findMany({
      select: { id: true, name: true, icon: true, isFeatured: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  return <MediaGalleryClient assets={assets} skills={skills} />;
}
