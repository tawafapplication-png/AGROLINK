"use client";

import { AdminForm, FormCard, IconField, OrderInput, TextArea, TextInput } from "@/features/admin/form";
import { parseTranslations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { ContentGroup } from "../registry";
import { saveContentItem } from "./actions";

type Item = { id: number; title: string; text: string; extra: string; icon: string; order: number; i18n?: string };

export function ContentItemForm({ group, item, nextOrder = 0 }: { group: ContentGroup; item?: Item | null; nextOrder?: number }) {
  const { locale } = useI18n();
  const f = group.fields;
  return (
    <AdminForm action={saveContentItem.bind(null, group.slug, item?.id ?? null)} cancelHref={`/admin/content/${group.slug}`} translations={parseTranslations(item?.i18n)}>
      <FormCard>
        <TextInput localized required name="title" label={f.title[locale]} defaultValue={item?.title} />
        {f.extra && <TextInput localized name="extra" label={f.extra[locale]} defaultValue={item?.extra} />}
        {f.text && <TextArea localized name="text" label={f.text[locale]} rows={3} defaultValue={item?.text} />}
        {f.icon && <IconField defaultValue={item?.icon} />}
        <OrderInput defaultValue={item?.order ?? nextOrder} />
      </FormCard>
    </AdminForm>
  );
}
