"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  saveSkillAction,
  deleteSkillAction,
  toggleSkillFeaturedAction,
} from "@/lib/actions";

export interface SkillRecord {
  id: string;
  name: string;
  category: string;
  icon: string | null;
  proficiency: string | null;
  isFeatured: boolean;
  sortOrder: number;
}

export interface SkillIconOption {
  id: string;
  originalName: string;
  url: string;
  altText: string | null;
}

interface SkillsManagerProps {
  skills: SkillRecord[];
  skillIcons: SkillIconOption[];
}

export function SkillsManager({ skills, skillIcons }: SkillsManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  const iconUploadRef = useRef<HTMLInputElement | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Languages & Frameworks");
  const [icon, setIcon] = useState<string>("");
  const [proficiency, setProficiency] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(skills.length);
  const [isFeatured, setIsFeatured] = useState(true);

  const [uploadingIcon, setUploadingIcon] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const resetForm = (nextSortOrder = skills.length) => {
    setEditingId(null);
    setName("");
    setCategory("Languages & Frameworks");
    setIcon("");
    setProficiency("");
    setSortOrder(nextSortOrder);
    setIsFeatured(true);
    setError(null);
  };

  const startEdit = (skill: SkillRecord) => {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setIcon(skill.icon || "");
    setProficiency(skill.proficiency || "");
    setSortOrder(skill.sortOrder);
    setIsFeatured(skill.isFeatured);
    setError(null);
    setStatusMessage(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingIcon(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", "skill-icon");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload icon");
      }
      if (data.asset?.url) {
        setIcon(data.asset.url);
      }
      toast.success(`Uploaded icon "${file.name}".`);
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to upload icon.");
    } finally {
      setUploadingIcon(false);
      if (iconUploadRef.current) {
        iconUploadRef.current.value = "";
      }
    }
  };

  const handleToggleFeatured = async (skill: SkillRecord) => {
    setTogglingId(skill.id);
    try {
      const res = await toggleSkillFeaturedAction(skill.id, !skill.isFeatured);
      if (res?.error) {
        toast.error(res.error);
        return;
      }
      toast.success(
        !skill.isFeatured
          ? `"${skill.name}" is now displayed.`
          : `"${skill.name}" is now hidden.`
      );
      router.refresh();
    } catch {
      toast.error("Failed to update skill visibility.");
    } finally {
      setTogglingId(null);
    }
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
    formData.set("name", name);
    formData.set("category", category);
    formData.set("icon", icon);
    formData.set("proficiency", proficiency);
    formData.set("sortOrder", String(sortOrder));
    if (isFeatured) {
      formData.set("isFeatured", "true");
    }

    try {
      const res = await saveSkillAction(formData);
      setSaving(false);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }

      const wasEditing = Boolean(editingId);
      const msg = wasEditing ? "Skill updated." : "Skill added.";
      resetForm(wasEditing ? skills.length : skills.length + 1);
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setSaving(false);
      setError("Failed to save skill.");
      toast.error("Failed to save skill.");
    }
  };

  const handleDelete = async (skill: SkillRecord) => {
    setDeletingId(skill.id);
    setError(null);
    setStatusMessage(null);

    try {
      const res = await deleteSkillAction(skill.id);
      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }
      if (editingId === skill.id) {
        resetForm(Math.max(0, skills.length - 1));
      }
      const msg = `Deleted "${skill.name}".`;
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setError("Failed to delete skill.");
      toast.error("Failed to delete skill.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* ADD / EDIT SKILL FORM */}
      <div className="lg:col-span-1" ref={formRef}>
        <div className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-semibold">
              {editingId ? "Edit Skill" : "Add New Skill"}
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
                Skill Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jetpack Compose"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Category *
              </label>
              <input
                type="text"
                name="category"
                list="skill-categories"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Languages & Frameworks"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
              <datalist id="skill-categories">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Proficiency (Optional)
              </label>
              <input
                type="text"
                name="proficiency"
                value={proficiency}
                onChange={(e) => setProficiency(e.target.value)}
                placeholder="e.g. Advanced / 4+ yrs"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98]">
                  Skill Icon
                </label>
                <div className="flex items-center gap-2">
                  <input
                    ref={iconUploadRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleIconUpload}
                  />
                  <button
                    type="button"
                    disabled={uploadingIcon}
                    onClick={() => iconUploadRef.current?.click()}
                    className="text-xs text-[#3B82F6] hover:underline disabled:opacity-50 cursor-pointer"
                  >
                    {uploadingIcon ? "Uploading..." : "+ Upload icon"}
                  </button>
                  <Link
                    href="/admin/media"
                    className="text-xs text-[#8a8f98] hover:text-[#F4F5F0]"
                  >
                    Manage
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2 p-2.5 rounded-xl bg-[#16181f] border border-[#2a2e39]">
                <button
                  type="button"
                  onClick={() => setIcon("")}
                  title="No icon"
                  className={`h-10 rounded-lg border text-xs font-mono transition cursor-pointer flex items-center justify-center ${
                    !icon
                      ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#F4F5F0]"
                      : "border-[#2a2e39] text-[#8a8f98] hover:border-[#3f4454]"
                  }`}
                >
                  None
                </button>
                {skillIcons.map((item) => {
                  const selected = icon === item.url;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIcon(item.url)}
                      title={item.originalName}
                      className={`h-10 rounded-lg border p-1.5 transition cursor-pointer flex items-center justify-center bg-[#0f1115] ${
                        selected
                          ? "border-[#3B82F6] ring-1 ring-[#3B82F6]"
                          : "border-[#2a2e39] hover:border-[#3f4454]"
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.altText || item.originalName}
                        className="w-6 h-6 object-contain"
                      />
                    </button>
                  );
                })}
              </div>
              {skillIcons.length === 0 && (
                <p className="text-xs text-[#8a8f98] mt-1.5">
                  Upload an icon above or in Media Library → Skill Icons.
                </p>
              )}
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
                id="isFeatured"
                name="isFeatured"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
              />
              <label htmlFor="isFeatured" className="text-xs text-[#8a8f98]">
                Feature in public portfolio skills list
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition disabled:opacity-50 cursor-pointer"
              >
                {saving ? "Saving..." : editingId ? "Save Changes" : "Add Skill"}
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

      {/* SKILLS LIST */}
      <div className="lg:col-span-2 space-y-6">
        {categories.map((cat) => {
          const categorySkills = skills.filter((s) => s.category === cat);
          return (
            <div
              key={cat}
              className="rounded-2xl bg-[#0f1115] border border-[#1f222a] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-[#1f222a] bg-[#14161c] flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8a8f98]">
                  {cat}
                </span>
                <span className="text-xs font-mono text-[#8a8f98]">
                  {categorySkills.length} {categorySkills.length === 1 ? "skill" : "skills"}
                </span>
              </div>

              <div className="divide-y divide-[#1f222a]">
                {categorySkills.map((skill) => {
                  const isEditing = editingId === skill.id;
                  return (
                    <div
                      key={skill.id}
                      className={`px-6 py-3.5 flex items-center justify-between gap-4 transition ${
                        isEditing ? "bg-[#3B82F6]/10" : "hover:bg-[#ffffff04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {skill.icon && (
                          <div className="w-8 h-8 rounded-lg bg-[#14161c] border border-[#1f222a] flex items-center justify-center shrink-0">
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              className="w-5 h-5 object-contain"
                            />
                          </div>
                        )}
                        <span className="text-sm font-medium text-[#F4F5F0] truncate">
                          {skill.name}
                        </span>
                        {skill.proficiency && (
                          <span className="text-xs text-[#8a8f98] font-mono shrink-0">
                            ({skill.proficiency})
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-[#8a8f98] font-mono mr-1">
                          #{skill.sortOrder}
                        </span>
                        <button
                          type="button"
                          disabled={togglingId === skill.id}
                          onClick={() => handleToggleFeatured(skill)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer disabled:opacity-50 ${
                            skill.isFeatured
                              ? "bg-[#3B82F6]/15 text-[#3B82F6] hover:bg-[#3B82F6]/25"
                              : "bg-[#ffffff0a] text-[#8a8f98] hover:text-[#F4F5F0]"
                          }`}
                        >
                          {togglingId === skill.id
                            ? "..."
                            : skill.isFeatured
                            ? "Displayed"
                            : "Hidden"}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(skill)}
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
                          disabled={deletingId === skill.id}
                          onClick={() => handleDelete(skill)}
                          className="px-2.5 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition disabled:opacity-50 cursor-pointer"
                        >
                          {deletingId === skill.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {skills.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            No skills added yet. Use the form on the left to add skills.
          </div>
        )}
      </div>
    </div>
  );
}
