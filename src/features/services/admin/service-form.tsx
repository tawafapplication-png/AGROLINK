"use client";

import { AdminForm, FormCard, IconField, ImageField, ListField, OrderInput, SlugInput, TextArea, TextInput } from "@/features/admin/form";
import { parseTranslations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { Service } from "../types";
import { saveService } from "./actions";

export function ServiceForm({ service }: { service?: Service | null }) {
  const f = useI18n().m.admin.services.form;
  return (
    <AdminForm action={saveService.bind(null, service?.id ?? null)} cancelHref="/admin/services" translations={parseTranslations(service?.i18n)}>
      <FormCard title={f.card}>
        <TextInput localized required name="title" label={f.name} defaultValue={service?.title} />
        <SlugInput defaultValue={service?.slug} />
        <TextArea localized required name="summary" label={f.summary} rows={2} defaultValue={service?.summary} />
        <TextArea localized name="longText" label={f.longText} rows={5} defaultValue={service?.longText} />
        <ListField localized name="details" label={f.details} defaultValue={service?.details} placeholder={f.detailsPlaceholder} />
      </FormCard>
      <FormCard title={f.mediaCard}>
        <IconField defaultValue={service?.icon} />
        <ImageField name="image" label={f.image} defaultValue={service?.image} />
        <OrderInput defaultValue={service?.order} />
      </FormCard>
    </AdminForm>
  );
}
