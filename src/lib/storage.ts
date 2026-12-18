import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { del, put } from "@vercel/blob";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "image/gif",
  "application/pdf",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

async function ensureUploadsDir() {
  try {
    await fs.access(UPLOADS_DIR);
  } catch {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  }
}

export async function saveFile(
  file: File
): Promise<{ filename: string; originalName: string; mimeType: string; size: number; url: string }> {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new Error(`Unsupported file type: ${file.type}. Allowed: JPEG, PNG, WebP, AVIF, SVG, GIF, PDF`);
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File exceeds maximum size of 10MB");
  }

  const ext = path.extname(file.name) || ".bin";
  const uniqueName = `${crypto.randomUUID()}${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`uploads/${uniqueName}`, file, {
      access: "public",
      contentType: file.type,
    });

    return {
      filename: uniqueName,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      url: blob.url,
    };
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured for production file uploads.");
  }

  // Local development fallback when BLOB_READ_WRITE_TOKEN is not set
  await ensureUploadsDir();
  const buffer = Buffer.from(await file.arrayBuffer());
  const filePath = path.join(UPLOADS_DIR, uniqueName);
  await fs.writeFile(filePath, buffer);

  return {
    filename: uniqueName,
    originalName: file.name,
    mimeType: file.type,
    size: file.size,
    url: `/uploads/${uniqueName}`,
  };
}

export async function deleteFile(urlOrFilename: string): Promise<boolean> {
  if (urlOrFilename.startsWith("http://") || urlOrFilename.startsWith("https://")) {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
    try {
      await del(urlOrFilename);
      return true;
    } catch {
      return false;
    }
  }

  const safeFilename = path.basename(urlOrFilename);
  const filePath = path.join(UPLOADS_DIR, safeFilename);

  try {
    await fs.unlink(filePath);
    return true;
  } catch {
    return false;
  }
}
