import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin";
import { TextsForm } from "@/features/site-content/admin/texts-form";
import { defaultFor, isSharedField, localeKey, TEXT_SECTIONS } from "@/features/site-content/registry";
import { getSavedTexts } from "@/features/site-content/server/queries";
import { TRANSLATED_LOCALES } from "@/shared/i18n/config";
import type { Translations } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const [{ section }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  return { title: TEXT_SECTIONS.find((s) => s.slug === section)?.title[locale] ?? a.common.notFound };
}

export default async function EditTexts({ params }: { params: Promise<{ section: string }> }) {
  const [{ section: slug }, saved, locale, { admin: a }] = await Promise.all([params, getSavedTexts(), getLocale(), getMessages()]);
  const section = TEXT_SECTIONS.find((s) => s.slug === slug);
  if (!section) notFound();

  // Arabic (and shared) values, plus what each translated field currently holds in EN / TR.
  const values = Object.fromEntries(section.fields.map((f) => [f.key, saved[f.key] ?? defaultFor(f, "ar")]));
  const translations: Translations = {};
  for (const l of TRANSLATED_LOCALES) {
    translations[l] = Object.fromEntries(section.fields.filter((f) => !isSharedField(f)).map((f) => {
      const k = localeKey(f.key, l);
      return [f.key, k in saved ? saved[k] : defaultFor(f, l)];
    }));
  }

  return (
    <>
      <PageHeader title={section.title[locale]} description={a.texts.resetHint}
        back={slug === "general" ? undefined : { href: "/admin/texts", label: a.nav.texts }} />
      <TextsForm section={section} values={values} translations={translations} />
    </>
  );
}
