"use server";

import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireAdmin } from "@/features/auth/server/session";
import { adminMessages } from "../lib/validate";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif",
  "application/pdf": "pdf",
};
const MAX = 8 * 1024 * 1024;

export async function uploadFile(formData: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const u = (await adminMessages()).upload;
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: u.none };
  const ext = TYPES[file.type];
  if (!ext) return { error: u.type };
  if (file.size > MAX) return { error: u.size };

  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${ext}`;
  await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/uploads/${name}` };
}
