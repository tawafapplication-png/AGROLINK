import "server-only";
import { cache } from "react";
import { db } from "@/shared/db/prisma";
import { toId } from "@/shared/lib/id";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale } from "@/shared/i18n/server";
import type { Locale } from "@/shared/i18n/config";
import { defaultFor, isSharedField, localeKey, TEXT_FIELDS } from "../registry";

export type Texts = Record<string, string>;
export type ContentItem = { id: number; title: string; text: string; extra: string; icon: string; order: number };

const savedTexts = cache(async () => Object.fromEntries((await db.siteText.findMany()).map((r) => [r.key, r.value])) as Texts);

/**
 * Page texts in a language. Per field: saved value for that language → built-in default
 * for that language → saved Arabic. Shared fields (images, links, phone…) have one value.
 */
export const getTexts = cache(async (forLocale?: Locale): Promise<Texts> => {
  const [saved, locale] = await Promise.all([savedTexts(), forLocale ?? getLocale()]);
  const out: Texts = {};
  for (const f of TEXT_FIELDS) {
    if (isSharedField(f) || locale === "ar") { out[f.key] = saved[f.key] ?? defaultFor(f, "ar"); continue; }
    const k = localeKey(f.key, locale);
    // A stored "" means "use the Arabic text"; no row means "use the built-in translation".
    const own = k in saved ? saved[k] : defaultFor(f, locale);
    out[f.key] = own || saved[f.key] || defaultFor(f, "ar");
  }
  return out;
});

/** Raw saved values (all languages) for the admin texts form. */
export const getSavedTexts = savedTexts;

export const getContent = cache(async (group: string): Promise<ContentItem[]> => {
  const [rows, locale] = await Promise.all([
    db.contentItem.findMany({
      where: { group },
      orderBy: [{ order: "asc" }, { id: "asc" }],
      select: { id: true, title: true, text: true, extra: true, icon: true, order: true, i18n: true },
    }),
    getLocale(),
  ]);
  return rows.map(({ i18n, ...r }) => localize({ ...r, i18n }, locale, I18N_FIELDS.contentItem)).map(({ i18n: _, ...r }) => r as ContentItem);
});

/** Admin edit form: raw Arabic columns + the `i18n` JSON. */
export const getContentItem = cache(async (raw: number | string) => {
  const id = toId(raw);
  return id === null ? null : db.contentItem.findUnique({ where: { id } });
});
