"use client";

import { LOCALES, type Locale } from "@/shared/i18n/config";
import { useI18n } from "@/shared/i18n/provider";
import { cn } from "@/shared/lib/cn";
import { useFieldError, useFormLang } from "./admin-form";

type Base = { name: string; label: string; hint?: string; full?: boolean; required?: boolean };
/** `localized`: one input per content language (AR in `name`, EN/TR in `en.name` / `tr.name`). */
type Localizable = { localized?: boolean };

export type Slot = {
  lang: Locale;
  /** Form field name for this language. */
  name: string;
  /** Not the language tab being shown (kept in the DOM so it is still submitted). */
  hidden: boolean;
  /** Saved translation (EN/TR) — Arabic comes from the component's own `defaultValue`. */
  value?: string;
  dir?: "rtl" | "ltr";
  /** Set only for localized fields, to label the input with its language. */
  badge?: Locale;
};

/** The inputs a field renders: just one, or one per language when the form is multilingual. */
export function useSlots(name: string, localized?: boolean): Slot[] {
  const { multilingual, lang, translations } = useFormLang();
  if (!localized || !multilingual) return [{ lang: "ar", name, hidden: false }];
  return LOCALES.map((l) => l === "ar"
    ? { lang: l, name, hidden: lang !== l, dir: "rtl", badge: l }
    : { lang: l, name: `${l}.${name}`, hidden: lang !== l, value: translations[l]?.[name], dir: "ltr", badge: l });
}

export function Field({ name, label, hint, full, required, hidden, badge, children }: Base & { hidden?: boolean; badge?: Locale; children: React.ReactNode }) {
  const error = useFieldError(name);
  return (
    <label className={cn("block", full && "sm:col-span-2", hidden && "hidden")}>
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700">
        <span>{label}{required && " *"}</span>
        {badge && <LangBadge lang={badge} />}
      </span>
      {children}
      {hint && !error && <span className="mt-1.5 block text-xs text-gray-400">{hint}</span>}
      {error && <span className="mt-1.5 block animate-fade-in text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

export function LangBadge({ lang }: { lang: Locale }) {
  return <span dir="ltr" className="rounded bg-slate-100 px-1.5 py-px text-[10px] font-semibold tracking-wide text-slate-500 ring-1 ring-inset ring-slate-200">{lang.toUpperCase()}</span>;
}

/** Hint for a slot: the field's own hint in Arabic, the fallback note in EN/TR. */
function useSlotHint(slot: Slot, hint?: string) {
  const { m } = useI18n();
  return slot.lang === "ar" || !slot.badge ? hint : m.admin.lang.fallback;
}

function SlotField({ slot, base, children }: { slot: Slot; base: Base; children: React.ReactNode }) {
  const hint = useSlotHint(slot, base.hint);
  return (
    <Field {...base} name={slot.name} hint={hint} required={base.required && slot.lang === "ar"} hidden={slot.hidden} badge={slot.badge}>
      {children}
    </Field>
  );
}

export function TextInput({ defaultValue, ltr, type = "text", placeholder, localized, ...b }: Base & Localizable & { defaultValue?: string | number; ltr?: boolean; type?: string; placeholder?: string }) {
  const slots = useSlots(b.name, localized);
  const { state } = useFormLang();
  return slots.map((s) => (
    <SlotField key={s.lang} slot={s} base={b}>
      <input name={s.name} type={type}
        defaultValue={s.lang === "ar" ? defaultValue : s.value}
        placeholder={s.lang === "ar" ? placeholder : String(defaultValue ?? "") || placeholder}
        dir={ltr ? "ltr" : s.dir}
        aria-invalid={!!state.errors?.[s.name] || undefined} className="form-input" />
    </SlotField>
  ));
}

export function TextArea({ defaultValue, rows = 4, localized, ...b }: Base & Localizable & { defaultValue?: string; rows?: number }) {
  const slots = useSlots(b.name, localized);
  const { state } = useFormLang();
  return slots.map((s) => (
    <SlotField key={s.lang} slot={s} base={{ ...b, full: b.full ?? true }}>
      <textarea name={s.name} rows={rows}
        defaultValue={s.lang === "ar" ? defaultValue : s.value}
        placeholder={s.lang === "ar" ? undefined : defaultValue}
        dir={s.dir}
        aria-invalid={!!state.errors?.[s.name] || undefined} className="form-input resize-y leading-7" />
    </SlotField>
  ));
}

export function SelectInput({ options, defaultValue, ...b }: Base & { options: { value: string | number; label: string }[]; defaultValue?: string | number }) {
  return (
    <Field {...b}>
      <select name={b.name} defaultValue={defaultValue} className="form-input">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Field>
  );
}

export function Checkbox({ name, label, hint, defaultChecked }: { name: string; label: string; hint?: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-colors duration-200 hover:border-gray-300 hover:bg-gray-50/60 has-[:checked]:border-primary-600/40 has-[:checked]:bg-primary-50/50">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 size-4 accent-primary-700" />
      <span>
        <span className="block text-sm font-medium text-gray-800">{label}</span>
        {hint && <span className="block text-xs text-gray-500">{hint}</span>}
      </span>
    </label>
  );
}

export function SlugInput({ defaultValue }: { defaultValue?: string }) {
  const { m } = useI18n();
  return <TextInput name="slug" label={m.admin.common.slug} ltr defaultValue={defaultValue} placeholder="red-lentils" hint={m.admin.common.slugHint} />;
}

export function OrderInput({ defaultValue = 0 }: { defaultValue?: number }) {
  const { m } = useI18n();
  return <TextInput name="order" label={m.admin.common.order} type="number" defaultValue={defaultValue} hint={m.admin.common.orderHint} />;
}
