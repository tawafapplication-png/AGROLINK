"use client";

import { AdminForm, FormCard, ImageField, OrderInput, SlugInput, TextArea, TextInput } from "@/features/admin/form";
import { parseTranslations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { Certificate } from "../types";
import { saveCertificate } from "./actions";

export function CertificateForm({ cert }: { cert?: Certificate | null }) {
  const f = useI18n().m.admin.certificates.form;
  return (
    <AdminForm action={saveCertificate.bind(null, cert?.id ?? null)} cancelHref="/admin/certificates" translations={parseTranslations(cert?.i18n)}>
      <FormCard title={f.card}>
        <TextInput required name="code" label={f.code} ltr defaultValue={cert?.code} hint={f.codeHint} />
        <SlugInput defaultValue={cert?.slug} />
        <TextInput localized required name="title" label={f.title} defaultValue={cert?.title} full />
        <TextInput name="number" label={f.number} ltr defaultValue={cert?.number} />
        <TextInput localized name="validUntil" label={f.validUntil} defaultValue={cert?.validUntil} hint={f.validHint} />
        <TextArea localized name="scope" label={f.scope} rows={2} defaultValue={cert?.scope} />
        <TextArea localized name="description" label={f.description} rows={3} defaultValue={cert?.description} />
      </FormCard>
      <FormCard title={f.filesCard}>
        <ImageField name="pdfUrl" label={f.pdf} accept="application/pdf" defaultValue={cert?.pdfUrl} />
        <ImageField name="image" label={f.image} defaultValue={cert?.image} />
        <OrderInput defaultValue={cert?.order} />
      </FormCard>
    </AdminForm>
  );
}
