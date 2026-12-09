"use client";

import {
  AdminForm, Checkbox, FormCard, ImageField, OrderInput, PairsField, SelectInput, SlugInput, TextArea, TextInput,
} from "@/features/admin/form";
import { parseTranslations, type Translations } from "@/shared/i18n/content";
import { useI18n } from "@/shared/i18n/provider";
import type { Category, Product } from "../types";
import { saveProduct } from "./actions";

// Pre-filled trade terms for a new product, in each content language.
const NEW_PRODUCT: { ar: { moq: string; packaging: string }; i18n: Translations } = {
  ar: {
    moq: "حاوية كاملة (قرابة ٢٥ طناً) · يمكن الشحن الجزئي حسب الطلب",
    packaging: "أكياس PP من ٥ إلى ٥٠ كغ · أكياس جامبو ١٠٠٠–١٢٥٠ كغ · تعبئة بعلامة المشتري",
  },
  i18n: {
    en: {
      moq: "Full container (approx. 25 tonnes) · partial shipments available on request",
      packaging: "PP bags from 5 to 50 kg · 1000–1250 kg jumbo bags · private-label packing",
    },
    tr: {
      moq: "Tam konteyner (yaklaşık 25 ton) · talep üzerine parsiyel sevkiyat mümkündür",
      packaging: "5–50 kg PP çuvallar · 1000–1250 kg big bag · alıcı markasıyla paketleme",
    },
  },
};

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const { m } = useI18n();
  const f = m.admin.products.form;
  return (
    <AdminForm action={saveProduct.bind(null, product?.id ?? null)} cancelHref="/admin/products"
      translations={product ? parseTranslations(product.i18n) : NEW_PRODUCT.i18n}>
      <FormCard title={f.basics}>
        <TextInput localized required name="name" label={f.name} defaultValue={product?.name} />
        <SlugInput defaultValue={product?.slug} />
        <SelectInput name="categoryId" label={`${f.category} *`} defaultValue={product?.category.id ?? ""}
          options={[{ value: "", label: f.choose }, ...categories.map((c) => ({ value: c.id, label: c.name }))]} />
        <TextInput localized name="highlight" label={f.highlight} defaultValue={product?.highlight} hint={f.highlightHint} />
        <TextArea localized required name="summary" label={f.summary} rows={3} defaultValue={product?.summary} />
      </FormCard>

      <FormCard title={f.imageCard}>
        <ImageField name="image" label={f.image} defaultValue={product?.image} />
      </FormCard>

      <FormCard title={f.tradeCard}>
        <PairsField localized name="specs" label={f.specs} defaultValue={product?.specs} keyLabel={f.specKey} valueLabel={f.specValue} />
        <TextArea localized name="moq" label={f.moq} rows={2} defaultValue={product?.moq ?? NEW_PRODUCT.ar.moq} />
        <TextArea localized name="packaging" label={f.packaging} rows={2} defaultValue={product?.packaging ?? NEW_PRODUCT.ar.packaging} />
      </FormCard>

      <FormCard title={f.displayCard}>
        <Checkbox name="published" label={f.published} hint={f.publishedHint} defaultChecked={product?.published ?? true} />
        <Checkbox name="organic" label={f.organic} hint={f.organicHint} defaultChecked={product?.organic} />
        <Checkbox name="core" label={f.core} hint={f.coreHint} defaultChecked={product?.core} />
        <OrderInput defaultValue={product?.order} />
      </FormCard>
    </AdminForm>
  );
}
