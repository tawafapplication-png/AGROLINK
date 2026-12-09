// Translatable database content: Arabic in the original columns, EN/TR in a JSON `i18n` column.
// Client-safe (used by admin forms too).

import { TRANSLATED_LOCALES, type Locale, type TranslatedLocale } from "./config";

export type Translations = Partial<Record<TranslatedLocale, Record<string, string>>>;

export function parseTranslations(raw: unknown): Translations {
  if (raw && typeof raw === "object") return raw as Translations;
  if (typeof raw !== "string" || !raw) return {};
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? (v as Translations) : {};
  } catch {
    return {};
  }
}

/** Empty means "not translated": blank text or an empty JSON list. */
export const isBlank = (v: unknown) => v == null || (typeof v === "string" && (v.trim() === "" || v.trim() === "[]" || v.trim() === "{}"));

/**
 * Returns the row with its translatable fields in `locale`.
 * Any field missing or empty in that language falls back to the Arabic value.
 */
export function localize<T extends Record<string, unknown>>(row: T & { i18n?: unknown }, locale: Locale, fields: readonly string[]): T {
  if (locale === "ar") return row;
  const tr = parseTranslations(row.i18n)[locale];
  if (!tr) return row;
  const out: Record<string, unknown> = { ...row };
  for (const f of fields) if (!isBlank(tr[f])) out[f] = tr[f];
  return out as T;
}

/** Collects `en.<field>` / `tr.<field>` form entries into the JSON stored in `i18n`. */
export function translationsFromForm(fd: FormData, fields: readonly string[]): string {
  const out: Translations = {};
  for (const lang of TRANSLATED_LOCALES) {
    const vals: Record<string, string> = {};
    for (const f of fields) {
      const v = String(fd.get(`${lang}.${f}`) ?? "").trim().slice(0, 10000);
      if (!isBlank(v)) vals[f] = v;
    }
    if (Object.keys(vals).length) out[lang] = vals;
  }
  return JSON.stringify(out);
}
