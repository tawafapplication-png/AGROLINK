import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin";
import { LegalForm } from "@/features/legal/admin/legal-form";
import { getLegalDoc } from "@/features/legal/server/queries";
import { fmt } from "@/shared/i18n/config";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const [doc, { admin: a }] = await Promise.all([getLegalDoc((await params).slug), getMessages()]);
  return { title: doc ? fmt(a.common.editTitle, { name: doc.title }) : a.common.notFound };
}

export default async function EditLegal({ params }: { params: Promise<{ slug: string }> }) {
  // Raw row: Arabic columns + EN/TR translations for the form.
  const [doc, locale, { admin: a }] = await Promise.all([getLegalDoc((await params).slug, { raw: true }), getLocale(), getMessages()]);
  if (!doc) notFound();
  return (<><PageHeader title={localize(doc, locale, ["title"]).title} back={{ href: "/admin/legal", label: a.nav.legal }} /><LegalForm doc={doc} /></>);
}
