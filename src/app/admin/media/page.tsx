import React from "react";
import { prisma } from "@/lib/db";
import { MediaGalleryClient } from "@/components/admin/MediaGalleryClient";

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
