import { notFound } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteMessage } from "@/features/contact/admin/actions";
import { db } from "@/shared/db/prisma";
import { fmt, INTL_LOCALE } from "@/shared/i18n/config";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";
import { toId } from "@/shared/lib/id";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.messages.one };
}

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id: raw }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  const t = a.messages;
  const id = toId(raw);
  const m = id === null ? null : await db.contactMessage.findUnique({ where: { id } });
  if (!m) notFound();
  if (!m.read) await db.contactMessage.update({ where: { id: m.id }, data: { read: true } });
  const product = m.product ? await db.product.findUnique({ where: { slug: m.product }, select: { name: true, i18n: true } }) : null;
  const rows: [string, React.ReactNode][] = [
    [t.name, m.name],
    [t.company, m.company || "—"],
    [t.email, <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 text-primary-700 hover:underline"><Mail className="size-4" /><span dir="ltr">{m.email}</span></a>],
    [t.phone, m.phone ? <a href={`tel:${m.phone}`} className="inline-flex items-center gap-1 text-primary-700 hover:underline"><Phone className="size-4" /><span dir="ltr">{m.phone}</span></a> : "—"],
    [t.product, product ? localize(product, locale, ["name"]).name : (m.product || "—")],
    [t.date, m.createdAt.toLocaleString(INTL_LOCALE[locale])],
  ];
  return (
    <>
      <PageHeader title={fmt(t.from, { name: m.name })} back={{ href: "/admin/messages", label: a.nav.messages }}>
        <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
          <Mail className="size-4" /> {t.reply}
        </a>
        <DeleteButton action={deleteMessage} id={m.id} />
      </PageHeader>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <dl className="divide-y divide-gray-900/[0.05] surface">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-4 px-5 py-3 text-sm"><dt className="w-20 shrink-0 text-gray-500">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="whitespace-pre-wrap surface p-6 leading-8 text-gray-800">{m.message}</div>
      </div>
    </>
  );
}
