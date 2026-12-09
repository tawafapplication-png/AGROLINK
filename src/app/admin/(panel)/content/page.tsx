import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/features/admin";
import { CONTENT_GROUPS } from "@/features/site-content/registry";
import { db } from "@/shared/db/prisma";
import { fmt } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.content };
}

export default async function ContentGroups() {
  const [groups, locale, { admin: a }] = await Promise.all([db.contentItem.groupBy({ by: ["group"], _count: true }), getLocale(), getMessages()]);
  const counts = Object.fromEntries(groups.map((g) => [g.group, g._count]));
  return (
    <>
      <PageHeader title={a.nav.content} description={a.content.description} />
      <div className="grid gap-3 sm:grid-cols-2">
        {CONTENT_GROUPS.map((g) => (
          <Link key={g.slug} href={`/admin/content/${g.slug}`} className="card card-hover group flex items-center gap-4 p-5">
            <div className="flex-1">
              <p className="font-bold">{g.title[locale]}</p>
              <p className="text-xs text-gray-500">{fmt(a.content.usedIn, { pages: g.usedIn[locale] })}</p>
            </div>
            <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">{counts[g.slug] ?? 0}</span>
            <ChevronLeft className="size-4 text-gray-400 ltr:-scale-x-100" />
          </Link>
        ))}
      </div>
    </>
  );
}
