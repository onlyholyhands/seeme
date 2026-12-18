"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { saveSocialLinkAction, deleteSocialLinkAction } from "@/lib/actions";

export interface SocialLinkRecord {
  id: string;
  platform: string;
  url: string;
  label: string;
  sortOrder: number;
  isVisible: boolean;
}

interface SocialLinksManagerProps {
  links: SocialLinkRecord[];
}

export function SocialLinksManager({ links }: SocialLinksManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [platform, setPlatform] = useState("");
  const [label, setLabel] = useState("");
  const [url, setUrl] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(links.length + 1);
  const [isVisible, setIsVisible] = useState(true);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const resetForm = (nextSortOrder = links.length + 1) => {
    setEditingId(null);
    setPlatform("");
    setLabel("");
    setUrl("");
    setSortOrder(nextSortOrder);
    setIsVisible(true);
    setError(null);
  };

  const startEdit = (link: SocialLinkRecord) => {
    setEditingId(link.id);
    setPlatform(link.platform);
    setLabel(link.label);
    setUrl(link.url);
    setSortOrder(link.sortOrder);
    setIsVisible(link.isVisible);
    setError(null);
    setStatusMessage(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setStatusMessage(null);

    const formData = new FormData();
    if (editingId) {
      formData.set("id", editingId);
    }
    formData.set("platform", platform);
    formData.set("label", label);
    formData.set("url", url);
    formData.set("sortOrder", String(sortOrder));
    if (isVisible) {
      formData.set("isVisible", "true");
    }

    try {
      const res = await saveSocialLinkAction(formData);
      setSaving(false);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }

      const wasEditing = Boolean(editingId);
      const msg = wasEditing ? "Social link updated." : "Social link added.";
      resetForm(wasEditing ? links.length + 1 : links.length + 2);
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setSaving(false);
      setError("Failed to save social link.");
      toast.error("Failed to save social link.");
    }
  };

  const handleDelete = async (link: SocialLinkRecord) => {
    setDeletingId(link.id);
    setError(null);
    setStatusMessage(null);

    try {
      const res = await deleteSocialLinkAction(link.id);
      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }
      if (editingId === link.id) {
        resetForm(Math.max(1, links.length));
      }
      const msg = `Deleted "${link.label}".`;
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setError("Failed to delete social link.");
      toast.error("Failed to delete social link.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* ADD / EDIT SOCIAL LINK FORM */}
      <div className="lg:col-span-1" ref={formRef}>
        <div className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-semibold">
              {editingId ? "Edit Social Link" : "Add Social Link"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => resetForm()}
                className="text-xs text-[#8a8f98] hover:text-[#F4F5F0] px-2.5 py-1 rounded-lg bg-[#ffffff0a] hover:bg-[#ffffff15] transition cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              {error}
            </div>
          )}

          {statusMessage && !error && (
            <p className="mb-4 text-xs font-mono text-[#3B82F6]">
              {statusMessage}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Platform Name *
              </label>
              <input
                type="text"
                name="platform"
                required
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                placeholder="e.g. GitHub / LinkedIn"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Label *
              </label>
              <input
                type="text"
                name="label"
                required
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. GitHub"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                URL *
              </label>
              <input
                type="text"
                name="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Sort Order
              </label>
              <input
                type="number"
                name="sortOrder"
                value={sortOrder}
                onChange={(e) => setSortOrder(parseInt(e.target.value || "0", 10) || 0)}
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="isVisible"
                name="isVisible"
                checked={isVisible}
                onChange={(e) => setIsVisible(e.target.checked)}
                className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
              />
              <label htmlFor="isVisible" className="text-xs text-[#8a8f98]">
                Visible on public site
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition disabled:opacity-50 cursor-pointer"
              >
                {saving ? "Saving..." : editingId ? "Save Changes" : "Add Link"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className="py-2.5 px-4 rounded-xl bg-[#ffffff0a] hover:bg-[#ffffff15] border border-[#ffffff10] text-sm font-medium text-[#8a8f98] hover:text-[#F4F5F0] transition cursor-pointer shrink-0"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* SOCIAL LINKS LIST */}
      <div className="lg:col-span-2 space-y-4">
        {links.map((link) => {
          const isEditing = editingId === link.id;
          return (
            <div
              key={link.id}
              className={`p-5 rounded-2xl bg-[#0f1115] border transition flex items-center justify-between gap-4 ${
                isEditing ? "border-[#3B82F6]/60 bg-[#3B82F6]/5" : "border-[#1f222a]"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold text-[#F4F5F0]">
                    {link.label}
                  </span>
                  <span className="text-xs font-mono text-[#8a8f98]">
                    ({link.platform})
                  </span>
                  {!link.isVisible && (
                    <span className="text-xs font-mono text-red-400">
                      Hidden
                    </span>
                  )}
                </div>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[#8a8f98] hover:text-[#3B82F6] truncate max-w-sm block mt-1"
                >
                  {link.url}
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-[#8a8f98] mr-1">
                  #{link.sortOrder}
                </span>
                <button
                  type="button"
                  onClick={() => startEdit(link)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    isEditing
                      ? "bg-[#3B82F6] text-white"
                      : "bg-[#ffffff0a] hover:bg-[#ffffff15] text-[#F4F5F0]"
                  }`}
                >
                  {isEditing ? "Editing" : "Edit"}
                </button>
                <button
                  type="button"
                  disabled={deletingId === link.id}
                  onClick={() => handleDelete(link)}
                  className="px-2.5 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition disabled:opacity-50 cursor-pointer"
                >
                  {deletingId === link.id ? "..." : "Delete"}
                </button>
              </div>
            </div>
          );
        })}

        {links.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            No social links configured yet.
          </div>
        )}
      </div>
    </div>
  );
}
