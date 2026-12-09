import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/features/admin";
import { TEXT_SECTIONS } from "@/features/site-content/registry";
import { fmt } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.texts };
}

export default async function TextsIndex() {
  const [locale, { admin: a }] = await Promise.all([getLocale(), getMessages()]);
  return (
    <>
      <PageHeader title={a.nav.texts} description={a.texts.description} />
      <div className="grid gap-3 sm:grid-cols-2">
        {TEXT_SECTIONS.map((s) => (
          <Link key={s.slug} href={`/admin/texts/${s.slug}`} className="card card-hover group flex items-center gap-4 p-5">
            <div className="flex-1">
              <p className="font-bold">{s.title[locale]}</p>
              <p className="text-xs text-gray-500">{fmt(a.texts.fieldsCount, { n: s.fields.length })}</p>
            </div>
            <ChevronLeft className="size-4 text-gray-400 ltr:-scale-x-100" />
          </Link>
        ))}
      </div>
    </>
  );
}
