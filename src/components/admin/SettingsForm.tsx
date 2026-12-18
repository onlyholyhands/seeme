"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateSettingsAction } from "@/lib/actions";

export interface SiteSettingsRecord {
  ownerName: string;
  headline: string;
  email: string;
  location: string;
  statusEn: string;
  statusEs: string;
  resumeUrl: string;
  bioEn: string;
  bioEs: string;
  copyright: string;
  seoTitle: string;
  seoDescription: string;
}

export function SettingsForm({
  settings,
}: {
  settings: Partial<SiteSettingsRecord> | null;
}) {
  const router = useRouter();
  const resumeUploadRef = useRef<HTMLInputElement | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeUrl, setResumeUrl] = useState(
    settings?.resumeUrl || "/docs/Resume_Francisco_Pacheco_Mobile_Engineer.pdf"
  );

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", "media");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload PDF");
      }
      if (data.asset?.url) {
        setResumeUrl(data.asset.url);
      }
      toast.success(`Uploaded "${file.name}". Click Save Settings to apply.`);
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to upload PDF.");
    } finally {
      setUploadingResume(false);
      if (resumeUploadRef.current) {
        resumeUploadRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData(e.currentTarget);
      const res = await updateSettingsAction(formData);
      if (res && "error" in res && res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Site settings saved.");
      router.refresh();
    } catch {
      toast.error("Failed to save site settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 md:p-8 rounded-2xl bg-[#0f1115] border border-[#1f222a] max-w-4xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Owner Full Name
            </label>
            <input
              type="text"
              name="ownerName"
              defaultValue={settings?.ownerName || "Francisco Pacheco"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Professional Headline
            </label>
            <input
              type="text"
              name="headline"
              defaultValue={settings?.headline || "Mobile Software Engineer"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Contact Email
            </label>
            <input
              type="email"
              name="email"
              defaultValue={settings?.email || "franciscopachecojob@gmail.com"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              defaultValue={settings?.location || "Málaga, ES"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Status Badge (English)
            </label>
            <input
              type="text"
              name="statusEn"
              defaultValue={settings?.statusEn || "Open to work"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Status Badge (Spanish)
            </label>
            <input
              type="text"
              name="statusEs"
              defaultValue={settings?.statusEs || "Disponible"}
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Resume PDF Download Path / URL
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                name="resumeUrl"
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                required
                className="flex-1 px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none font-mono"
              />
              <input
                ref={resumeUploadRef}
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={handleResumeUpload}
              />
              <button
                type="button"
                disabled={uploadingResume}
                onClick={() => resumeUploadRef.current?.click()}
                className="px-4 py-2 rounded-lg bg-[#ffffff0a] hover:bg-[#ffffff15] border border-[#2a2e39] text-sm font-medium text-[#F4F5F0] transition disabled:opacity-50 cursor-pointer shrink-0"
              >
                {uploadingResume ? "Uploading..." : "Upload PDF"}
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Bio (English)
            </label>
            <textarea
              name="bioEn"
              rows={3}
              defaultValue={settings?.bioEn || ""}
              placeholder="Personal bio description in English..."
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Bio (Spanish)
            </label>
            <textarea
              name="bioEs"
              rows={3}
              defaultValue={settings?.bioEs || ""}
              placeholder="Personal bio description in Spanish..."
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              Footer Copyright Text
            </label>
            <input
              type="text"
              name="copyright"
              defaultValue={
                settings?.copyright || "© 2026 · FRANCISCO PACHECO · MÁLAGA"
              }
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              SEO Meta Title
            </label>
            <input
              type="text"
              name="seoTitle"
              defaultValue={
                settings?.seoTitle ||
                "Francisco Pacheco — Mobile Kotlin Developer"
              }
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-2">
              SEO Meta Description
            </label>
            <input
              type="text"
              name="seoDescription"
              defaultValue={
                settings?.seoDescription ||
                "Portfolio of Francisco Pacheco, Mobile Software Engineer specializing in Kotlin, Jetpack Compose, and Clean Architecture."
              }
              required
              className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#1f222a] flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="py-2.5 px-6 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition disabled:opacity-50 cursor-pointer"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
