// Client-safe i18n configuration shared by the public site and the admin panel.

export const LOCALES = ["ar", "en", "tr"] as const;
export type Locale = (typeof LOCALES)[number];
/** Languages stored in the `i18n` JSON columns (Arabic lives in the original columns). */
export const TRANSLATED_LOCALES = ["en", "tr"] as const;
export type TranslatedLocale = (typeof TRANSLATED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "lang";
/** `?lang=en` in any URL switches (and remembers) the language. */
export const LOCALE_PARAM = "lang";

export const isLocale = (v: unknown): v is Locale => typeof v === "string" && (LOCALES as readonly string[]).includes(v);
export const dirOf = (locale: Locale): "rtl" | "ltr" => (locale === "ar" ? "rtl" : "ltr");

/** Order and labels used by the language switchers (TR | EN | AR like the original site). */
export const SWITCHER_ORDER: Locale[] = ["tr", "en", "ar"];
export const LOCALE_NAMES: Record<Locale, string> = { ar: "العربية", en: "English", tr: "Türkçe" };

/** BCP-47 tags for Intl (dates, numbers). */
export const INTL_LOCALE: Record<Locale, string> = { ar: "ar", en: "en-GB", tr: "tr-TR" };

/** Replace `{name}` placeholders. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}
