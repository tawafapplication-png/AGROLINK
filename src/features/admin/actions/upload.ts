"use server";

import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";
import { requireAdmin } from "@/features/auth/server/session";
import { adminMessages } from "../lib/validate";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif",
  "application/pdf": "pdf",
};
/** Vercel rejects request bodies over 4.5 MB, so keep files under that. */
const MAX = 4 * 1024 * 1024;

/**
 * Stores an admin upload and returns its public URL.
 * - Vercel: Vercel Blob (BLOB_READ_WRITE_TOKEN is added when a Blob store is connected to the project).
 * - Local development: the `uploads/` folder, served by /uploads/[file].
 */
export async function uploadFile(formData: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const u = (await adminMessages()).upload;
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: u.none };
  const ext = TYPES[file.type];
  if (!ext) return { error: u.type };
  if (file.size > MAX) return { error: u.size };

  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${ext}`;
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`uploads/${name}`, file, { access: "public", contentType: file.type, addRandomSuffix: false });
      return { url: blob.url };
    }
    // Vercel's disk is read-only and wiped between requests: files written there would vanish.
    if (process.env.VERCEL) return { error: u.storage };
    await mkdir(UPLOAD_DIR, { recursive: true });
    await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
    return { url: `/uploads/${name}` };
  } catch (e) {
    console.error("Upload failed", e);
    return { error: u.failed };
  }
}
