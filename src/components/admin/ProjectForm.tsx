"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { saveProjectAction } from "@/lib/actions";

export interface ProjectInitialData {
  id?: string;
  title?: string;
  slug?: string;
  coverImage?: string;
  tagKey?: string;
  category?: string;
  status?: string;
  isFeatured?: boolean;
  sortOrder?: number;
  liveUrl?: string | null;
  githubUrl?: string | null;
  shortDescEn?: string;
  shortDescEs?: string;
  fullDescEn?: string | null;
  fullDescEs?: string | null;
  problem?: string | null;
  approach?: string | null;
  solution?: string | null;
  outcomes?: string | null;
  skills?: { skillId?: string; skill?: { id: string } }[];
}

interface ProjectFormProps {
  initialData?: ProjectInitialData | null;
  allSkills: { id: string; name: string; category: string }[];
}

export function ProjectForm({ initialData, allSkills }: ProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    initialData?.skills?.map((s) => s.skillId || s.skill?.id || "").filter(Boolean) || []
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!initialData) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
      );
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (data.asset?.url) {
        setCoverImage(data.asset.url);
        toast.success("Cover image uploaded.");
      } else {
        toast.error(data.error || "Upload failed.");
      }
    } catch {
      toast.error("Error uploading file.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const fd = new FormData(e.currentTarget);
    // Append selected skills
    selectedSkills.forEach((id) => fd.append("skills", id));

    try {
      const res = await saveProjectAction(fd);
      if (res?.success) {
        toast.success(initialData?.id ? "Project updated." : "Project created.");
        router.push("/admin/projects");
        router.refresh();
      } else {
        const msg = (res && "error" in res && res.error) || "Failed to save project.";
        setError(msg);
        toast.error(msg);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleSkill = (id: string) => {
    setSelectedSkills((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {initialData?.id && <input type="hidden" name="id" value={initialData.id} />}

      {/* CORE DETAILS */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-5">
        <h3 className="font-semibold text-lg text-[#F4F5F0]">Basic Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Title</label>
            <input
              type="text"
              name="title"
              value={title}
              onChange={handleTitleChange}
              required
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="e.g. QORA"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Slug</label>
            <input
              type="text"
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] font-mono focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="qora"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Category</label>
            <input
              type="text"
              name="category"
              defaultValue={initialData?.category || "Mobile"}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Status</label>
            <select
              name="status"
              defaultValue={initialData?.status || "published"}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Tag Label</label>
            <input
              type="text"
              name="tagKey"
              defaultValue={initialData?.tagKey || "ENTERPRISE · 2026"}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Sort Order</label>
            <input
              name="sortOrder"
              type="number"
              defaultValue={initialData?.sortOrder || 0}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            name="isFeatured"
            value="true"
            defaultChecked={initialData?.isFeatured ?? true}
            id="isFeatured"
            className="w-4 h-4 rounded bg-[#090909] border-[#1f222a] text-[#3B82F6] focus:ring-0"
          />
          <label htmlFor="isFeatured" className="text-sm font-medium">
            Featured on Homepage
          </label>
        </div>
      </div>

      {/* COVER IMAGE */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-4">
        <h3 className="font-semibold text-lg text-[#F4F5F0]">Cover Image</h3>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
          {coverImage ? (
            <img
              src={coverImage}
              alt="Cover Preview"
              className="w-32 h-20 rounded-xl object-cover bg-black border border-white/10 shrink-0"
            />
          ) : (
            <div className="w-32 h-20 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs text-[#8a8f98] shrink-0">
              No Image
            </div>
          )}
          <div className="flex-1 w-full space-y-2">
            <input
              type="text"
              name="coverImage"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              required
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="/img/projects/cover.png or upload a new file below"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="text-xs text-[#8a8f98] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-[#ffffff0a] file:text-white hover:file:bg-[#ffffff15] file:cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* DESCRIPTIONS */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-5">
        <h3 className="font-semibold text-lg text-[#F4F5F0]">Descriptions & Story</h3>

        <div>
          <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Short Description (EN)</label>
          <textarea
            name="shortDescEn"
            rows={2}
            defaultValue={initialData?.shortDescEn || ""}
            required
            className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Short Description (ES)</label>
          <textarea
            name="shortDescEs"
            rows={2}
            defaultValue={initialData?.shortDescEs || ""}
            required
            className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Problem Statement</label>
            <textarea
              name="problem"
              rows={3}
              defaultValue={initialData?.problem || ""}
              className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="Operational challenge or need addressed"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Engineering Approach</label>
            <textarea
              name="approach"
              rows={3}
              defaultValue={initialData?.approach || ""}
              className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="Architectural design choices"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Implemented Solution</label>
            <textarea
              name="solution"
              rows={3}
              defaultValue={initialData?.solution || ""}
              className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="Core implemented capabilities"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Outcomes & Status</label>
            <textarea
              name="outcomes"
              rows={3}
              defaultValue={initialData?.outcomes || ""}
              className="w-full p-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="Measured impact, benchmarks or milestones"
            />
          </div>
        </div>
      </div>

      {/* SKILLS ASSOCIATIONS */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-4">
        <h3 className="font-semibold text-lg text-[#F4F5F0]">Associated Skills</h3>
        <p className="text-xs text-[#8a8f98]">Select the technologies utilized in this project.</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {allSkills.map((s) => {
            const active = selectedSkills.includes(s.id);
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => toggleSkill(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                  active
                    ? "bg-[#3B82F6] text-white border-[#3B82F6]"
                    : "bg-[#090909] text-[#8a8f98] border-[#1f222a] hover:border-white/20"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* LINKS */}
      <div className="p-6 rounded-2xl bg-[#111317] border border-[#1f222a] space-y-4">
        <h3 className="font-semibold text-lg text-[#F4F5F0]">External Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">Live Demo URL</label>
            <input
              type="text"
              name="liveUrl"
              defaultValue={initialData?.liveUrl || ""}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-[#8a8f98] mb-2 tracking-wider">GitHub / Repo URL</label>
            <input
              type="text"
              name="githubUrl"
              defaultValue={initialData?.githubUrl || ""}
              className="w-full h-11 px-4 rounded-xl bg-[#090909] border border-[#1f222a] text-sm text-[#F4F5F0] focus:outline-none focus:border-[#3B82F6] transition"
              placeholder="https://github.com/..."
            />
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition cursor-pointer disabled:opacity-50"
        >
          {loading ? "Saving Project..." : "Save Project"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 rounded-xl bg-[#ffffff0a] hover:bg-[#ffffff15] text-[#8a8f98] hover:text-white font-medium text-sm transition cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
