"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { saveExperienceAction, deleteExperienceAction } from "@/lib/actions";

export interface ExperienceRecord {
  id: string;
  type: string;
  roleEn: string;
  roleEs: string;
  company: string;
  location: string | null;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  descEn: string | null;
  descEs: string | null;
  pointsEn: string | null;
  pointsEs: string | null;
  tags: string | null;
  sortOrder: number;
  isPublished: boolean;
  notifTitle: string | null;
  notifContent: string | null;
  notifApp: string | null;
  notifLink: string | null;
  notifLinkText: string | null;
}

function parseArrayToText(raw: string | null, separator: "\n" | ", "): string {
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item)).join(separator);
    }
  } catch {
    // Plain text fallback
  }
  return raw;
}

function parseArrayItems(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    // Plain text fallback
  }
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

interface ExperienceManagerProps {
  experiences: ExperienceRecord[];
}

export function ExperienceManager({ experiences }: ExperienceManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [type, setType] = useState("work");
  const [company, setCompany] = useState("");
  const [roleEn, setRoleEn] = useState("");
  const [roleEs, setRoleEs] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [location, setLocation] = useState("");
  const [isCurrent, setIsCurrent] = useState(false);
  const [descEn, setDescEn] = useState("");
  const [descEs, setDescEs] = useState("");
  const [pointsEn, setPointsEn] = useState("");
  const [pointsEs, setPointsEs] = useState("");
  const [tags, setTags] = useState("");
  const [notifApp, setNotifApp] = useState("");
  const [notifTitle, setNotifTitle] = useState("");
  const [notifContent, setNotifContent] = useState("");
  const [notifLink, setNotifLink] = useState("");
  const [notifLinkText, setNotifLinkText] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(experiences.length);
  const [isPublished, setIsPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const resetForm = (nextSortOrder = experiences.length) => {
    setEditingId(null);
    setType("work");
    setCompany("");
    setRoleEn("");
    setRoleEs("");
    setStartDate("");
    setEndDate("");
    setLocation("");
    setIsCurrent(false);
    setDescEn("");
    setDescEs("");
    setPointsEn("");
    setPointsEs("");
    setTags("");
    setNotifApp("");
    setNotifTitle("");
    setNotifContent("");
    setNotifLink("");
    setNotifLinkText("");
    setSortOrder(nextSortOrder);
    setIsPublished(true);
    setError(null);
  };

  const startEdit = (exp: ExperienceRecord) => {
    setEditingId(exp.id);
    setType(exp.type || "work");
    setCompany(exp.company);
    setRoleEn(exp.roleEn);
    setRoleEs(exp.roleEs);
    setStartDate(exp.startDate);
    setEndDate(exp.endDate);
    setLocation(exp.location || "");
    setIsCurrent(exp.isCurrent);
    setDescEn(exp.descEn || "");
    setDescEs(exp.descEs || "");
    setPointsEn(parseArrayToText(exp.pointsEn, "\n"));
    setPointsEs(parseArrayToText(exp.pointsEs, "\n"));
    setTags(parseArrayToText(exp.tags, ", "));
    setNotifApp(exp.notifApp || "");
    setNotifTitle(exp.notifTitle || "");
    setNotifContent(exp.notifContent || "");
    setNotifLink(exp.notifLink || "");
    setNotifLinkText(exp.notifLinkText || "");
    setSortOrder(exp.sortOrder);
    setIsPublished(exp.isPublished);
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
    formData.set("type", type);
    formData.set("company", company);
    formData.set("roleEn", roleEn);
    formData.set("roleEs", roleEs);
    formData.set("startDate", startDate);
    formData.set("endDate", endDate);
    formData.set("location", location);
    if (isCurrent) {
      formData.set("isCurrent", "true");
    }
    formData.set("descEn", descEn);
    formData.set("descEs", descEs);
    formData.set("pointsEn", pointsEn);
    formData.set("pointsEs", pointsEs);
    formData.set("tags", tags);
    formData.set("notifApp", notifApp);
    formData.set("notifTitle", notifTitle);
    formData.set("notifContent", notifContent);
    formData.set("notifLink", notifLink);
    formData.set("notifLinkText", notifLinkText);
    formData.set("sortOrder", String(sortOrder));
    if (isPublished) {
      formData.set("isPublished", "true");
    }

    try {
      const res = await saveExperienceAction(formData);
      setSaving(false);

      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }

      const wasEditing = Boolean(editingId);
      const msg = wasEditing ? "Timeline entry updated." : "Timeline entry added.";
      resetForm(wasEditing ? experiences.length : experiences.length + 1);
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setSaving(false);
      setError("Failed to save timeline entry.");
      toast.error("Failed to save timeline entry.");
    }
  };

  const handleDelete = async (exp: ExperienceRecord) => {
    setDeletingId(exp.id);
    setError(null);
    setStatusMessage(null);

    try {
      const res = await deleteExperienceAction(exp.id);
      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }
      if (editingId === exp.id) {
        resetForm(Math.max(0, experiences.length - 1));
      }
      const msg = `Deleted "${exp.company}".`;
      setStatusMessage(msg);
      toast.success(msg);
      router.refresh();
    } catch {
      setError("Failed to delete timeline entry.");
      toast.error("Failed to delete timeline entry.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* ADD / EDIT EXPERIENCE FORM */}
      <div className="lg:col-span-1" ref={formRef}>
        <div className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-semibold">
              {editingId ? "Edit Timeline Entry" : "Add Timeline Entry"}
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
                Type *
              </label>
              <select
                name="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              >
                <option value="work">Work Experience</option>
                <option value="devops">DevOps & Cloud Experience</option>
                <option value="education">Education</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Company / Organization *
              </label>
              <input
                type="text"
                name="company"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. QORA Technologies"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Role (English) *
              </label>
              <input
                type="text"
                name="roleEn"
                required
                value={roleEn}
                onChange={(e) => setRoleEn(e.target.value)}
                placeholder="e.g. Mobile Software Engineer"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Role (Spanish) *
              </label>
              <input
                type="text"
                name="roleEs"
                required
                value={roleEs}
                onChange={(e) => setRoleEs(e.target.value)}
                placeholder="e.g. Ingeniero de Software Móvil"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Start Date *
                </label>
                <input
                  type="text"
                  name="startDate"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  placeholder="2025"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  End Date *
                </label>
                <input
                  type="text"
                  name="endDate"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  placeholder="PRESENT"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Málaga, ES / Remote"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Description (English)
              </label>
              <textarea
                name="descEn"
                rows={2}
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                placeholder="Summary of responsibilities..."
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Description (Spanish)
              </label>
              <textarea
                name="descEs"
                rows={2}
                value={descEs}
                onChange={(e) => setDescEs(e.target.value)}
                placeholder="Resumen de responsabilidades..."
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Bullet Points (EN — 1 per line)
              </label>
              <textarea
                name="pointsEn"
                rows={3}
                value={pointsEn}
                onChange={(e) => setPointsEn(e.target.value)}
                placeholder="One achievement or task per line..."
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Bullet Points (ES — 1 per line)
              </label>
              <textarea
                name="pointsEs"
                rows={3}
                value={pointsEs}
                onChange={(e) => setPointsEs(e.target.value)}
                placeholder="Un logro o tarea por línea..."
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                name="tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Kotlin, Jetpack Compose, Clean Architecture"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="pt-2 border-t border-[#1f222a] space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Notification App Label
                </label>
                <input
                  type="text"
                  name="notifApp"
                  value={notifApp}
                  onChange={(e) => setNotifApp(e.target.value)}
                  placeholder="e.g. Milestone / DevOps Lab"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Notification Popover Title
                </label>
                <input
                  type="text"
                  name="notifTitle"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  placeholder="e.g. First App Shipped!"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Notification Content
                </label>
                <textarea
                  name="notifContent"
                  rows={2}
                  value={notifContent}
                  onChange={(e) => setNotifContent(e.target.value)}
                  placeholder="e.g. Leading mobile architecture with Kotlin & Compose..."
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                    Notif Link URL
                  </label>
                  <input
                    type="text"
                    name="notifLink"
                    value={notifLink}
                    onChange={(e) => setNotifLink(e.target.value)}
                    placeholder="https://... or #"
                    className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                    Notif Link Text
                  </label>
                  <input
                    type="text"
                    name="notifLinkText"
                    value={notifLinkText}
                    onChange={(e) => setNotifLinkText(e.target.value)}
                    placeholder="View Repo"
                    className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1f222a]">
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
              <div className="flex flex-col justify-end gap-2 pb-1">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isCurrent"
                    name="isCurrent"
                    checked={isCurrent}
                    onChange={(e) => setIsCurrent(e.target.checked)}
                    className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
                  />
                  <label htmlFor="isCurrent" className="text-xs text-[#8a8f98]">
                    Current Role
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isPublished"
                    name="isPublished"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
                  />
                  <label htmlFor="isPublished" className="text-xs text-[#8a8f98]">
                    Published
                  </label>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition disabled:opacity-50 cursor-pointer"
              >
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Save Changes"
                  : "Add Timeline Entry"}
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

      {/* TIMELINE LIST */}
      <div className="lg:col-span-2 space-y-4">
        {experiences.map((exp) => {
          const isEditing = editingId === exp.id;
          const expTags = parseArrayItems(exp.tags);
          return (
            <div
              key={exp.id}
              className={`p-6 rounded-2xl bg-[#0f1115] border transition flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                isEditing ? "border-[#3B82F6]/60 bg-[#3B82F6]/5" : "border-[#1f222a]"
              }`}
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-base font-bold text-[#F4F5F0]">
                    {exp.company}
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ffffff0a] text-[#8a8f98] uppercase">
                    {exp.type}
                  </span>
                  {exp.isCurrent && (
                    <span className="text-xs font-mono text-[#3B82F6]">
                      Current
                    </span>
                  )}
                  {!exp.isPublished && (
                    <span className="text-xs font-mono text-red-400">
                      Hidden
                    </span>
                  )}
                </div>

                <div className="text-sm font-medium text-[#c5c8cf]">
                  {exp.roleEn} <span className="text-[#8a8f98]">/ {exp.roleEs}</span>
                </div>

                <div className="text-xs font-mono text-[#8a8f98]">
                  {exp.startDate} — {exp.endDate} {exp.location ? `· ${exp.location}` : ""}
                </div>

                {exp.descEn && (
                  <p className="text-xs text-[#8a8f98] pt-1 leading-relaxed">
                    {exp.descEn}
                  </p>
                )}

                {expTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {expTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#14161c] border border-[#1f222a] text-[#8a8f98]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {exp.notifTitle && (
                  <div className="mt-3 p-3 rounded-lg bg-[#14161c] border border-[#1f222a] text-xs text-[#8a8f98]">
                    <span className="font-mono text-[#c5c8cf]">Notification: </span>
                    {exp.notifTitle}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-[#8a8f98] mr-1">#{exp.sortOrder}</span>
                <button
                  type="button"
                  onClick={() => startEdit(exp)}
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
                  disabled={deletingId === exp.id}
                  onClick={() => handleDelete(exp)}
                  className="px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition disabled:opacity-50 cursor-pointer"
                >
                  {deletingId === exp.id ? "..." : "Delete"}
                </button>
              </div>
            </div>
          );
        })}

        {experiences.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            No timeline items yet. Add an experience above.
          </div>
        )}
      </div>
    </div>
  );
}
