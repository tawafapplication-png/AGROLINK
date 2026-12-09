"use server";

import { z } from "zod";
import { requireAdmin } from "@/features/auth/server/session";
import type { FormState } from "@/features/admin/lib/form-state";
import { adminMessages, parseForm } from "@/features/admin/lib/validate";
import { translationsFromForm } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { zJson, zOptional, zText } from "@/features/admin/lib/schemas";
import { db } from "@/shared/db/prisma";
import { revalidateSite } from "@/shared/lib/revalidate";

const schema = z.object({
  title: zText(200),
  updated: zOptional(60),
  intro: zOptional(3000),
  sections: zJson(z.array(z.object({ title: z.string(), body: z.array(z.string()) }))),
});

export async function saveLegalDoc(slug: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = await parseForm(schema, Object.fromEntries(fd));
  if (!parsed.ok) return parsed.state;
  const data = { ...parsed.data, sections: JSON.stringify(parsed.data.sections), i18n: translationsFromForm(fd, I18N_FIELDS.legalDoc) };
  await db.legalDoc.upsert({ where: { slug }, update: data, create: { slug, ...data } });
  revalidateSite();
  return { ok: true, message: (await adminMessages()).legal.saved };
}
