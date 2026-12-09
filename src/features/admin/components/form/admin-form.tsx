"use client";

import { createContext, startTransition, useActionState, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { Languages, Loader2, Save } from "lucide-react";
import { LOCALES, type Locale } from "@/shared/i18n/config";
import type { Translations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import { cn } from "@/shared/lib/cn";
import type { FormState } from "../../lib/form-state";

type FormCtx = {
  state: FormState;
  /** True when the form edits content in AR/EN/TR (shows the language tabs). */
  multilingual: boolean;
  /** Content language currently shown. */
  lang: Locale;
  translations: Translations;
};

const Ctx = createContext<FormCtx>({ state: {}, multilingual: false, lang: "ar", translations: {} });
export const useFieldError = (name: string) => useContext(Ctx).state.errors?.[name];
export const useFormLang = () => useContext(Ctx);

export function AdminForm({
  action, children, cancelHref, submitLabel, translations,
}: {
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  children: React.ReactNode;
  cancelHref?: string;
  submitLabel?: string;
  /** Pass the row's EN/TR translations (or `{}` for a new row) to enable the language tabs. */
  translations?: Translations;
}) {
  const { m } = useI18n();
  const [state, formAction, pending] = useActionState(action, {});
  const [lang, setLang] = useState<Locale>("ar");
  const multilingual = translations !== undefined;

  // Validation errors are on the Arabic (required) fields: bring them into view.
  useEffect(() => {
    if (state.errors && Object.keys(state.errors).length) setLang("ar");
  }, [state]);

  return (
    <Ctx.Provider value={{ state, multilingual, lang, translations: translations ?? {} }}>
      <form
        noValidate
        className="space-y-6"
        // onSubmit بدلاً من action حتى لا يُعاد ضبط الحقول عند وجود أخطاء
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          startTransition(() => formAction(fd));
        }}
      >
        {multilingual && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200">
            <div className="flex min-w-0 items-center gap-2.5 text-sm">
              <Languages className="size-4 shrink-0 text-slate-400" />
              <span className="font-medium text-slate-700">{m.admin.lang.tabs}</span>
              <span className="hidden truncate text-xs text-slate-400 sm:inline">
                {lang === "ar" ? m.admin.lang.sourceRequired : m.admin.lang.translatedHint}
              </span>
            </div>
            <LangTabs value={lang} onChange={setLang} />
          </div>
        )}
        {state.message && (
          <p role="alert" className={`animate-fade-in rounded-xl px-4 py-3 text-sm font-medium ring-1 ${state.ok ? "bg-primary-50 text-primary-800 ring-primary-600/15" : "bg-red-50 text-red-700 ring-red-600/15"}`}>{state.message}</p>
        )}
        {children}
        <div className="glass-light sticky bottom-3 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg ring-1 ring-gray-900/5 sm:px-5">
          <SubmitButton label={submitLabel ?? m.admin.common.save} pending={pending} />
          {cancelHref && <Link href={cancelHref} className="pressable rounded-xl px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-900/[0.05] hover:text-gray-900">{m.admin.common.cancel}</Link>}
          {multilingual && <LangTabs value={lang} onChange={setLang} compact className="ms-auto" />}
        </div>
      </form>
    </Ctx.Provider>
  );
}

/** AR | EN | TR segmented control (white / light-gray, like the admin header switcher). */
function LangTabs({ value, onChange, compact, className }: { value: Locale; onChange: (l: Locale) => void; compact?: boolean; className?: string }) {
  const { m } = useI18n();
  return (
    <div role="tablist" aria-label={m.admin.lang.tabs} className={cn("inline-flex shrink-0 gap-0.5 rounded-lg bg-slate-100 p-0.5 ring-1 ring-slate-200", className)}>
      {LOCALES.map((l) => (
        <button key={l} type="button" role="tab" aria-selected={value === l} lang={l} onClick={() => onChange(l)}
          className={cn("rounded-md font-semibold transition-colors duration-150 ease-out",
            compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-[13px]",
            value === l ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900")}>
          {compact ? l.toUpperCase() : m.admin.lang[l]}
        </button>
      ))}
    </div>
  );
}

function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button disabled={pending} className="pressable inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-150 ease-out hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70">
      {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} {label}
    </button>
  );
}

export function FormCard({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="surface p-5 sm:p-7">
      {title && <h2 className="mb-6 border-b border-gray-900/[0.06] pb-4 text-[0.95rem] font-semibold text-gray-900">{title}</h2>}
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}
