"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface MediaUploadButtonProps {
  kind?: "media" | "skill-icon";
  label?: string;
  accept?: string;
}

export default function MediaUploadButton({
  kind = "media",
  label = "Upload Asset",
  accept = "image/*,.pdf",
}: MediaUploadButtonProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("kind", kind);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Upload failed");
      }

      toast.success(`Uploaded "${file.name}".`);
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="flex items-center gap-3">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleFileChange}
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}
        className="py-2.5 px-4 rounded-xl bg-[#3B82F6] hover:bg-blue-600 disabled:opacity-50 text-white font-medium text-sm transition flex items-center gap-2 cursor-pointer"
      >
        <span>{uploading ? "Uploading..." : label}</span>
      </button>
    </div>
  );
}
