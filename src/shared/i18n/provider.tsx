"use client";

import { createContext, useContext, useEffect } from "react";
import { dirOf, isLocale, LOCALE_COOKIE, type Locale } from "./config";
import type { Messages } from "./messages";
import { setLocale } from "./actions";

type Ctx = { locale: Locale; dir: "rtl" | "ltr"; m: Messages };
const I18nContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "lang";

export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: React.ReactNode }) {
  // localStorage mirrors the cookie; it restores the language if cookies were cleared.
  useEffect(() => {
    try {
      const hasCookie = document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!hasCookie && isLocale(saved) && saved !== locale) void setLocale(saved);
      else localStorage.setItem(STORAGE_KEY, locale);
    } catch {}
  }, [locale]);

  return <I18nContext.Provider value={{ locale, dir: dirOf(locale), m: messages }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
