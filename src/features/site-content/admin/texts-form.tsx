"use client";

import { AdminForm, FormCard, ImageField, TextArea, TextInput } from "@/features/admin/form";
import type { Translations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import { isSharedField, type TextSection } from "../registry";
import { saveTexts } from "./actions";

/** `values`: Arabic values; `translations`: EN/TR values keyed by text key. */
export function TextsForm({ section, values, translations }: { section: TextSection; values: Record<string, string>; translations: Translations }) {
  const { locale, m } = useI18n();
  return (
    <AdminForm action={saveTexts.bind(null, section.slug)} translations={translations}>
      <FormCard>
        {section.fields.map((f) => {
          const v = values[f.key];
          const label = f.label[locale];
          const shared = isSharedField(f);
          if (f.type === "image") return <ImageField key={f.key} name={f.key} label={label} defaultValue={v} />;
          if (f.type === "textarea") return <TextArea key={f.key} localized={!shared} name={f.key} label={label} defaultValue={v} rows={3} />;
          return <TextInput key={f.key} localized={!shared} name={f.key} label={label} defaultValue={v} ltr={f.type === "url" || shared}
            hint={shared && f.type !== "url" ? m.admin.lang.shared : undefined} full={f.type === "url" ? false : undefined} />;
        })}
      </FormCard>
    </AdminForm>
  );
}
