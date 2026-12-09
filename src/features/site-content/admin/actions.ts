"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/server/session";
import type { FormState } from "@/features/admin/lib/form-state";
import { zOptional, zOrder, zText } from "@/features/admin/lib/schemas";
import { adminMessages, parseForm } from "@/features/admin/lib/validate";
import { db } from "@/shared/db/prisma";
import { TRANSLATED_LOCALES } from "@/shared/i18n/config";
import { translationsFromForm } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { revalidateSite } from "@/shared/lib/revalidate";
import { defaultFor, getContentGroup, isSharedField, localeKey, TEXT_SECTIONS } from "../registry";

const read = (fd: FormData, name: string) => String(fd.get(name) ?? "").trim().slice(0, 10000);

/**
 * Saves a texts section in every language. A value equal to the built-in default is not stored.
 * An emptied EN/TR field is stored as "" so the site falls back to the Arabic text.
 */
export async function saveTexts(sectionSlug: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const a = await adminMessages();
  const section = TEXT_SECTIONS.find((s) => s.slug === sectionSlug);
  if (!section) return { message: a.validation.unknownSection };
  const ops = [];
  for (const f of section.fields) {
    const entries: [string, string | null][] = [[f.key, read(fd, f.key)]];
    if (!isSharedField(f)) for (const l of TRANSLATED_LOCALES) entries.push([localeKey(f.key, l), fd.has(`${l}.${f.key}`) ? read(fd, `${l}.${f.key}`) : null]);
    for (const [key, value] of entries) {
      if (value === null) continue;
      const lang = key.includes("@") ? (key.split("@")[1] as (typeof TRANSLATED_LOCALES)[number]) : "ar";
      ops.push(value === defaultFor(f, lang)
        ? db.siteText.deleteMany({ where: { key } })
        : db.siteText.upsert({ where: { key }, update: { value }, create: { key, value } }));
    }
  }
  await db.$transaction(ops);
  revalidateSite();
  return { ok: true, message: a.texts.saved };
}

export async function resetText(key: string) {
  await requireAdmin();
  await db.siteText.deleteMany({ where: { key } });
  revalidateSite();
}

const itemSchema = z.object({
  title: zText(300),
  text: zOptional(3000),
  extra: zOptional(300),
  icon: zOptional(40),
  order: zOrder,
});

export async function saveContentItem(group: string, id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  if (!getContentGroup(group)) return { message: (await adminMessages()).validation.unknownGroup };
  const parsed = await parseForm(itemSchema, Object.fromEntries(fd));
  if (!parsed.ok) return parsed.state;
  const data = { ...parsed.data, i18n: translationsFromForm(fd, I18N_FIELDS.contentItem) };
  if (id) await db.contentItem.update({ where: { id }, data });
  else await db.contentItem.create({ data: { ...data, group } });
  revalidateSite();
  redirect(`/admin/content/${group}?status=${id ? "saved" : "created"}`);
}

export async function deleteContentItem(id: number | string) {
  await requireAdmin();
  const item = await db.contentItem.delete({ where: { id: Number(id) } });
  revalidateSite();
  revalidatePath(`/admin/content/${item.group}`);
  redirect(`/admin/content/${item.group}?status=deleted`);
}

export async function moveContentItem(id: number | string, dir: "up" | "down") {
  await requireAdmin();
  const item = await db.contentItem.findUniqueOrThrow({ where: { id: Number(id) } });
  const list = await db.contentItem.findMany({ where: { group: item.group }, orderBy: [{ order: "asc" }, { id: "asc" }] });
  const i = list.findIndex((x) => x.id === item.id);
  const j = dir === "up" ? i - 1 : i + 1;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  await db.$transaction(list.map((x, idx) => db.contentItem.update({ where: { id: x.id }, data: { order: idx } })));
  revalidateSite();
  revalidatePath(`/admin/content/${item.group}`);
}
