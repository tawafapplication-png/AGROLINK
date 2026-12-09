import Link from "next/link";
import { Badge, DeleteButton, EmptyState, Flash, PageHeader } from "@/features/admin";
import { deleteMessage } from "@/features/contact/admin/actions";
import { db } from "@/shared/db/prisma";
import { fmt, INTL_LOCALE } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.messages };
}

export default async function Messages({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, rows, locale, { admin: a }] = await Promise.all([
    searchParams, db.contactMessage.findMany({ orderBy: { createdAt: "desc" } }), getLocale(), getMessages(),
  ]);
  const t = a.messages;
  return (
    <>
      <PageHeader title={t.title} description={fmt(t.count, { n: rows.length })} />
      <Flash status={status} />
      {rows.length ? (
        <ul className="divide-y divide-gray-900/[0.05] overflow-hidden surface">
          {rows.map((m) => (
            <li key={m.id} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-primary-50/40">
              <span className={`size-2 shrink-0 rounded-full ${m.read ? "bg-gray-200" : "bg-secondary-500"}`} title={m.read ? t.read : t.unread} />
              <Link href={`/admin/messages/${m.id}`} className="min-w-0 flex-1">
                <p className={m.read ? "text-gray-700" : "font-bold"}>{m.name}{m.company && <span className="font-normal text-gray-400"> · {m.company}</span>}</p>
                <p className="truncate text-sm text-gray-500">{m.message}</p>
              </Link>
              {m.product && <Badge tone="green">{m.product}</Badge>}
              <span className="hidden text-xs text-gray-400 sm:block">{m.createdAt.toLocaleString(INTL_LOCALE[locale])}</span>
              <DeleteButton action={deleteMessage} id={m.id} />
            </li>
          ))}
        </ul>
      ) : <EmptyState text={t.empty} />}
    </>
  );
}
