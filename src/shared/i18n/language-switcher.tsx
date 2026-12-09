"use client";

import { useOptimistic, useTransition } from "react";
import { LOCALE_NAMES, SWITCHER_ORDER, type Locale } from "./config";
import { useI18n } from "./provider";
import { setLocale } from "./actions";

const VARIANTS = {
  // Public site top bar (dark green strip).
  site: {
    wrap: "gap-1",
    item: "rounded-full px-2.5 py-0.5 font-semibold transition-colors",
    active: "bg-secondary-500 text-gray-900",
    idle: "hover:bg-white/10 hover:text-white",
  },
  // Mobile menu (light panel).
  light: {
    wrap: "gap-1",
    item: "rounded-full px-3 py-1 text-sm font-semibold transition-colors",
    active: "bg-secondary-500 text-gray-900",
    idle: "text-gray-600 hover:bg-gray-100",
  },
  // Admin header: white / slate segmented control.
  admin: {
    wrap: "gap-0.5 rounded-lg bg-slate-100 p-0.5 ring-1 ring-slate-200",
    item: "rounded-md px-2 py-1 text-xs font-semibold transition-colors duration-150 ease-out",
    active: "bg-white text-slate-900 shadow-sm",
    idle: "text-slate-500 hover:text-slate-900",
  },
} as const;

export function LanguageSwitcher({ variant = "site", order = SWITCHER_ORDER, className = "" }: { variant?: keyof typeof VARIANTS; order?: readonly Locale[]; className?: string }) {
  const { locale, m } = useI18n();
  const [pending, start] = useTransition();
  const [shown, setShown] = useOptimistic(locale);
  const v = VARIANTS[variant];

  const choose = (l: Locale) => {
    if (l === locale) return;
    try { localStorage.setItem("lang", l); } catch {}
    start(async () => {
      setShown(l);
      await setLocale(l);
    });
  };

  return (
    <div role="group" aria-label={m.site.common.language} aria-busy={pending} dir="ltr" className={`flex items-center ${v.wrap} ${className}`}>
      {order.map((l) => (
        <button key={l} type="button" lang={l} title={LOCALE_NAMES[l]} aria-pressed={l === shown} onClick={() => choose(l)}
          className={`${v.item} ${l === shown ? v.active : v.idle}`}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
