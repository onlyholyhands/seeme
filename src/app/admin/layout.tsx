import "./admin.css";
import React from "react";
import type { Metadata } from "next";
import { getCurrentAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminToaster } from "@/components/admin/AdminToaster";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Admin — Eze Joel",
    template: "%s — Eze Joel",
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return (
      <div className="admin-root min-h-screen bg-canvas text-ink">
        {children}
        <AdminToaster />
      </div>
    );
  }

  return (
    <div className="admin-root min-h-screen bg-canvas text-ink flex flex-col md:flex-row">
      <AdminSidebar logoutAction={logoutAction} />
      <main className="flex-1 min-w-0 overflow-y-auto p-5 sm:p-8 md:p-10 max-w-6xl">
        {children}
      </main>
      <AdminToaster />
    </div>
  );
}
