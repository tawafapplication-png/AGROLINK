import { Prisma } from "@prisma/client";
import type { AdminMessages } from "@/shared/i18n/messages/admin.ar";

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string> };

export function prismaState(e: unknown, v: AdminMessages["validation"]): FormState {
  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    if (e.code === "P2002") return { message: v.duplicate, errors: { slug: v.slugTaken } };
    if (e.code === "P2003") return { message: v.inUse };
    if (e.code === "P2025") return { message: v.notFound };
  }
  throw e;
}

/** قراءة FormData إلى كائن مع تحويل checkbox ("on") */
export function formObject(fd: FormData) {
  const o: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) if (!k.startsWith("$")) o[k] = typeof v === "string" ? v : v;
  return o;
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const autoSlug = (prefix: string) => `${prefix}-${Date.now().toString(36)}`;
