import React from "react";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "default" },
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Site & Profile Settings</h1>
        <p className="text-sm text-[#8a8f98] mt-1">
          Configure personal bio, contact email, resume link, availability status, and SEO metadata.
        </p>
      </div>

      <SettingsForm settings={settings} />
    </div>
  );
}
