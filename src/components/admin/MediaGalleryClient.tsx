"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteMediaAction, updateMediaAction } from "@/lib/actions";
import MediaUploadButton from "@/components/admin/MediaUploadButton";
import { ActionButton } from "@/components/admin/ActionButton";

export interface MediaAssetRecord {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  altText: string | null;
  kind: string;
  createdAt: Date | string;
}

export interface LinkedSkillRecord {
  id: string;
  name: string;
  icon: string | null;
  isFeatured: boolean;
}

interface MediaGalleryClientProps {
  assets: MediaAssetRecord[];
  skills: LinkedSkillRecord[];
}

export function MediaGalleryClient({ assets, skills }: MediaGalleryClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"media" | "skill-icon">("media");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editAltText, setEditAltText] = useState("");
  const [replaceFile, setReplaceFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const mediaAssets = assets.filter((a) => a.kind !== "skill-icon");
  const skillIcons = assets.filter((a) => a.kind === "skill-icon");
  const visibleAssets = activeTab === "skill-icon" ? skillIcons : mediaAssets;

  const startEdit = (asset: MediaAssetRecord) => {
    setEditingId(asset.id);
    setEditName(asset.originalName);
    setEditAltText(asset.altText || "");
    setReplaceFile(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditAltText("");
    setReplaceFile(null);
  };

  const handleSave = async (e: React.FormEvent, id: string) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.set("id", id);
    formData.set("originalName", editName);
    formData.set("altText", editAltText);
    if (replaceFile) {
      formData.set("file", replaceFile);
    }

    try {
      const res = await updateMediaAction(formData);
      if (res?.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Media item updated.");
      cancelEdit();
      router.refresh();
    } catch {
      toast.error("Failed to update media item.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Media Library</h1>
          <p className="text-sm text-[#8a8f98] mt-1">
            {activeTab === "skill-icon"
              ? "Upload, update, and manage skill icons used in the portfolio."
              : "Upload and manage screenshots, mockups, and assets."}
          </p>
        </div>
        <MediaUploadButton
          kind={activeTab}
          label={activeTab === "skill-icon" ? "Upload Skill Icon" : "Upload Asset"}
          accept={activeTab === "skill-icon" ? "image/*" : "image/*,.pdf"}
        />
      </div>

      {/* TABS */}
      <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-[#1f222a] pb-3">
        <button
          type="button"
          onClick={() => {
            setActiveTab("media");
            cancelEdit();
          }}
          className={`admin-btn admin-btn-sm ${
            activeTab === "media" ? "admin-btn-accent-soft" : "admin-btn-secondary"
          }`}
        >
          Media Assets ({mediaAssets.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("skill-icon");
            cancelEdit();
          }}
          className={`admin-btn admin-btn-sm ${
            activeTab === "skill-icon" ? "admin-btn-accent-soft" : "admin-btn-secondary"
          }`}
        >
          Skill Icons ({skillIcons.length})
        </button>
        {activeTab === "skill-icon" && (
          <Link
            href="/admin/skills"
            className="admin-btn admin-btn-xs admin-btn-accent-soft ml-auto"
          >
            Assign &amp; select displayed skills →
          </Link>
        )}
      </div>

      <div
        className={`grid gap-6 ${
          activeTab === "skill-icon"
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {visibleAssets.map((asset) => {
          const isEditing = editingId === asset.id;
          const linkedSkills =
            activeTab === "skill-icon"
              ? skills.filter((s) => s.icon === asset.url)
              : [];

          return (
            <div
              key={asset.id}
              className="rounded-2xl bg-[#0f1115] border border-[#1f222a] overflow-hidden flex flex-col justify-between"
            >
              <div
                className={`${
                  activeTab === "skill-icon" ? "h-32 p-4" : "aspect-video"
                } bg-[#14161c] relative flex items-center justify-center overflow-hidden border-b border-[#1f222a]`}
              >
                {asset.mimeType.startsWith("image/") ? (
                  <img
                    src={asset.url}
                    alt={asset.altText || asset.originalName}
                    className={
                      activeTab === "skill-icon"
                        ? "w-14 h-14 object-contain"
                        : "w-full h-full object-cover"
                    }
                  />
                ) : (
                  <span className="text-xs font-mono uppercase text-[#8a8f98]">
                    PDF / File
                  </span>
                )}
              </div>

              <div className="p-4 space-y-3">
                {isEditing ? (
                  <form onSubmit={(e) => handleSave(e, asset.id)} className="space-y-3">
                    <div>
                      <label className="block text-xs text-[#8a8f98] mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#16181f] border border-[#2a2e39] text-xs text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a8f98] mb-1">
                        Alt Text
                      </label>
                      <input
                        type="text"
                        value={editAltText}
                        onChange={(e) => setEditAltText(e.target.value)}
                        placeholder="Optional description"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#16181f] border border-[#2a2e39] text-xs text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#8a8f98] mb-1">
                        Replace File (Optional)
                      </label>
                      <input
                        type="file"
                        accept={activeTab === "skill-icon" ? "image/*" : "image/*,.pdf"}
                        onChange={(e) => setReplaceFile(e.target.files?.[0] || null)}
                        className="w-full text-xs text-[#8a8f98] file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:bg-[#ffffff0a] file:text-[#F4F5F0] file:text-xs cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="submit"
                        disabled={saving}
                        className="admin-btn admin-btn-sm admin-btn-primary flex-1"
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="admin-btn admin-btn-sm admin-btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      <div
                        className="text-sm font-medium text-[#F4F5F0] truncate"
                        title={asset.originalName}
                      >
                        {asset.originalName}
                      </div>
                      {activeTab === "skill-icon" && (
                        <div className="text-xs text-[#8a8f98] mt-1 truncate">
                          {linkedSkills.length > 0
                            ? `Used by: ${linkedSkills.map((s) => s.name).join(", ")}`
                            : "Not assigned to any skill"}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#8a8f98]">
                      <span>{(asset.size / 1024).toFixed(1)} KB</span>
                      <span>{new Date(asset.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#1f222a]">
                      <button
                        type="button"
                        onClick={() => startEdit(asset)}
                        className="admin-btn admin-btn-sm admin-btn-secondary"
                      >
                        Edit
                      </button>

                      <ActionButton
                        action={deleteMediaAction.bind(null, asset.id)}
                        label="Delete"
                        pendingLabel="..."
                        successMessage={`Deleted "${asset.originalName}".`}
                        errorMessage="Failed to delete media asset."
                        variant="danger"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {visibleAssets.length === 0 && (
          <div className="col-span-full p-12 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            {activeTab === "skill-icon"
              ? 'No skill icons uploaded yet. Click "Upload Skill Icon" to add icons.'
              : 'No media uploaded yet. Click "Upload Asset" to add images.'}
          </div>
        )}
      </div>
    </div>
  );
}
