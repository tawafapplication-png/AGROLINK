"use client";

import { AdminForm, FormCard, OrderInput, SlugInput, TextInput } from "@/features/admin/form";
import { parseTranslations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { Category } from "../types";
import { saveCategory } from "./actions";

export function CategoryForm({ category }: { category?: Category | null }) {
  const { m } = useI18n();
  return (
    <AdminForm action={saveCategory.bind(null, category?.id ?? null)} cancelHref="/admin/categories" translations={parseTranslations(category?.i18n)}>
      <FormCard>
        <TextInput localized required name="name" label={m.admin.categories.form.name} defaultValue={category?.name} />
        <SlugInput defaultValue={category?.slug} />
        <OrderInput defaultValue={category?.order} />
      </FormCard>
    </AdminForm>
  );
}
