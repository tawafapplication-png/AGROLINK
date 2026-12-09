"use client";

import { AdminForm, FormCard, SectionsField, TextArea, TextInput } from "@/features/admin/form";
import { parseTranslations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { LegalDoc } from "../types";
import { saveLegalDoc } from "./actions";

export function LegalForm({ doc }: { doc: LegalDoc }) {
  const f = useI18n().m.admin.legal.form;
  return (
    <AdminForm action={saveLegalDoc.bind(null, doc.slug)} cancelHref="/admin/legal" translations={parseTranslations(doc.i18n)}>
      <FormCard>
        <TextInput localized required name="title" label={f.title} defaultValue={doc.title} />
        <TextInput localized name="updated" label={f.updated} defaultValue={doc.updated} />
        <TextArea localized name="intro" label={f.intro} rows={3} defaultValue={doc.intro} />
        <SectionsField localized name="sections" label={f.sections} defaultValue={doc.sections} />
      </FormCard>
    </AdminForm>
  );
}
