"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  saveResumeCardAction,
  deleteResumeCardAction,
  toggleResumeCardPublishedAction,
} from "@/lib/actions";

export interface ResumeCardRecord {
  id: string;
  tagEn: string;
  tagEs: string;
  titleEn: string;
  titleEs: string;
  iconUrl: string | null;
  itemsEn: string;
  itemsEs: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
}

function parseItems(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function ResumeCardsManager({ cards }: { cards: ResumeCardRecord[] }) {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  const iconUploadRef = useRef<HTMLInputElement | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tagEn, setTagEn] = useState("");
  const [tagEs, setTagEs] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [titleEs, setTitleEs] = useState("");
  const [iconUrl, setIconUrl] = useState("");
  const [itemsEn, setItemsEn] = useState("");
  const [itemsEs, setItemsEs] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(cards.length + 1);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const [uploadingIcon, setUploadingIcon] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const resetForm = (nextOrder = cards.length + 1) => {
    setEditingId(null);
    setTagEn("");
    setTagEs("");
    setTitleEn("");
    setTitleEs("");
    setIconUrl("");
    setItemsEn("");
    setItemsEs("");
    setSortOrder(nextOrder);
    setIsFeatured(false);
    setIsPublished(true);
    setError(null);
  };

  const startEdit = (card: ResumeCardRecord) => {
    setEditingId(card.id);
    setTagEn(card.tagEn);
    setTagEs(card.tagEs);
    setTitleEn(card.titleEn);
    setTitleEs(card.titleEs);
    setIconUrl(card.iconUrl || "");
    setItemsEn(parseItems(card.itemsEn).join("\n"));
    setItemsEs(parseItems(card.itemsEs).join("\n"));
    setSortOrder(card.sortOrder);
    setIsFeatured(card.isFeatured);
    setIsPublished(card.isPublished);
    setError(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingIcon(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", "media");

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      if (data.asset?.url) {
        setIconUrl(data.asset.url);
      }
      toast.success(`Uploaded "${file.name}".`);
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploadingIcon(false);
      if (iconUploadRef.current) iconUploadRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const formData = new FormData();
    if (editingId) formData.set("id", editingId);
    formData.set("tagEn", tagEn);
    formData.set("tagEs", tagEs);
    formData.set("titleEn", titleEn);
    formData.set("titleEs", titleEs);
    formData.set("iconUrl", iconUrl);
    formData.set("itemsEn", itemsEn);
    formData.set("itemsEs", itemsEs);
    formData.set("sortOrder", String(sortOrder));
    if (isFeatured) formData.set("isFeatured", "true");
    formData.set("isPublished", isPublished ? "true" : "false");

    try {
      const res = await saveResumeCardAction(formData);
      if (res?.error) {
        setError(res.error);
        toast.error(res.error);
        return;
      }
      const wasEditing = Boolean(editingId);
      resetForm(wasEditing ? cards.length + 1 : cards.length + 2);
      toast.success(wasEditing ? "Resume card updated." : "Resume card added.");
      router.refresh();
    } catch {
      setError("Failed to save resume card.");
      toast.error("Failed to save resume card.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (card: ResumeCardRecord) => {
    setTogglingId(card.id);
    try {
      const res = await toggleResumeCardPublishedAction(card.id, !card.isPublished);
      if (res?.error) {
        toast.error(res.error);
        return;
      }
      toast.success(
        !card.isPublished
          ? `"${card.titleEn}" is now displayed.`
          : `"${card.titleEn}" is now hidden.`
      );
      router.refresh();
    } catch {
      toast.error("Failed to update visibility.");
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (card: ResumeCardRecord) => {
    setDeletingId(card.id);
    try {
      const res = await deleteResumeCardAction(card.id);
      if (res?.error) {
        toast.error(res.error);
        return;
      }
      if (editingId === card.id) resetForm();
      toast.success(`Deleted "${card.titleEn}".`);
      router.refresh();
    } catch {
      toast.error("Failed to delete resume card.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* ADD / EDIT FORM */}
      <div className="lg:col-span-1" ref={formRef}>
        <div className="p-6 rounded-2xl bg-[#0f1115] border border-[#1f222a]">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-base font-semibold">
              {editingId ? "Edit Resume Card" : "Add Resume Card"}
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Tag (EN) *
                </label>
                <input
                  type="text"
                  required
                  value={tagEn}
                  onChange={(e) => setTagEn(e.target.value)}
                  placeholder="CORE STACK"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Tag (ES)
                </label>
                <input
                  type="text"
                  value={tagEs}
                  onChange={(e) => setTagEs(e.target.value)}
                  placeholder="STACK PRINCIPAL"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Title (EN) *
                </label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  placeholder="Mobile Developer"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                  Title (ES)
                </label>
                <input
                  type="text"
                  value={titleEs}
                  onChange={(e) => setTitleEs(e.target.value)}
                  placeholder="Mobile Developer"
                  className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98]">
                  Icon URL
                </label>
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
                  {uploadingIcon ? "Uploading..." : "+ Upload image"}
                </button>
              </div>
              <input
                type="text"
                value={iconUrl}
                onChange={(e) => setIconUrl(e.target.value)}
                placeholder="/external-emojis/mobile-phone.png"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Items (EN, one per line) *
              </label>
              <textarea
                rows={5}
                required
                value={itemsEn}
                onChange={(e) => setItemsEn(e.target.value)}
                placeholder={"Kotlin\nSwift\nJetpack Compose"}
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Items (ES, one per line)
              </label>
              <textarea
                rows={4}
                value={itemsEs}
                onChange={(e) => setItemsEs(e.target.value)}
                placeholder="Defaults to English items if left empty"
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#8a8f98] mb-1.5">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(parseInt(e.target.value || "0", 10) || 0)}
                className="w-full px-3 py-2 rounded-lg bg-[#16181f] border border-[#2a2e39] text-sm text-[#F4F5F0] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2 text-xs text-[#8a8f98] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
                />
                <span>Highlight as featured card</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-[#8a8f98] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="rounded border-[#2a2e39] bg-[#16181f] text-[#3B82F6] focus:ring-0"
                />
                <span>Display on public portfolio</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 text-white font-medium text-sm transition disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Add Resume Card"}
            </button>
          </form>
        </div>
      </div>

      {/* CARDS LIST */}
      <div className="lg:col-span-2 space-y-4">
        {cards.map((card) => {
          const isEditing = editingId === card.id;
          const items = parseItems(card.itemsEn);
          return (
            <div
              key={card.id}
              className={`p-5 rounded-2xl bg-[#0f1115] border transition ${
                isEditing ? "border-[#3B82F6]" : "border-[#1f222a]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {card.iconUrl && (
                    <div className="w-10 h-10 rounded-xl bg-[#14161c] border border-[#1f222a] flex items-center justify-center shrink-0">
                      <img
                        src={card.iconUrl}
                        alt={card.titleEn}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#8a8f98]">
                      {card.tagEn}
                      {card.isFeatured ? " · Featured" : ""}
                    </div>
                    <div className="text-base font-semibold text-[#F4F5F0] truncate">
                      {card.titleEn}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-[#8a8f98] font-mono mr-1">
                    #{card.sortOrder}
                  </span>
                  <button
                    type="button"
                    disabled={togglingId === card.id}
                    onClick={() => handleTogglePublished(card)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer disabled:opacity-50 ${
                      card.isPublished
                        ? "bg-[#3B82F6]/15 text-[#3B82F6] hover:bg-[#3B82F6]/25"
                        : "bg-[#ffffff0a] text-[#8a8f98] hover:text-[#F4F5F0]"
                    }`}
                  >
                    {togglingId === card.id
                      ? "..."
                      : card.isPublished
                      ? "Displayed"
                      : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(card)}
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
                    disabled={deletingId === card.id}
                    onClick={() => handleDelete(card)}
                    className="px-2.5 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition disabled:opacity-50 cursor-pointer"
                  >
                    {deletingId === card.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#1f222a] text-xs text-[#8a8f98]">
                {items.join(" · ")}
              </div>
            </div>
          );
        })}

        {cards.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-[#0f1115] border border-[#1f222a] text-[#8a8f98] text-sm">
            No resume cards added yet. Use the form on the left to add cards.
          </div>
        )}
      </div>
    </div>
  );
}
