import "server-only";
import { cache } from "react";
import { db } from "@/shared/db/prisma";
import { parseJson } from "@/shared/lib/json";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale } from "@/shared/i18n/server";
import type { LegalDoc, LegalSection } from "../types";

/** Public page in the visitor's language; `{ raw: true }` = Arabic columns + `i18n` (admin form). */
export const getLegalDoc = cache(async (slug: string, opts: { raw?: boolean } = {}): Promise<LegalDoc | null> => {
  const r = await db.legalDoc.findUnique({ where: { slug } });
  if (!r) return null;
  const d = opts.raw ? r : localize(r, await getLocale(), I18N_FIELDS.legalDoc);
  return { ...d, sections: parseJson<LegalSection[]>(d.sections, []) };
});

export const getLegalDocs = async () => {
  const [rows, locale] = await Promise.all([db.legalDoc.findMany({ select: { slug: true, title: true, updated: true, i18n: true } }), getLocale()]);
  return rows.map((r) => localize(r, locale, ["title", "updated"] as const));
};
