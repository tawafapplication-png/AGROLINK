import Link from "next/link";
import { ArrowUpLeft, Award, Briefcase, ChevronLeft, FolderTree, Inbox, Mail, Package, Type, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/features/admin";
import { TEXT_SECTIONS } from "@/features/site-content/registry";
import { db } from "@/shared/db/prisma";
import { fmt, INTL_LOCALE } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";
import { cn } from "@/shared/lib/cn";

type Metric = { href: string; label: string; value: number; hint: string; Icon: LucideIcon; attention?: boolean };

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.dashboard };
}

export default async function Dashboard() {
  const [products, hidden, categories, services, certificates, unread, messages, locale, { admin: a }] = await Promise.all([
    db.product.count(), db.product.count({ where: { published: false } }), db.category.count(), db.service.count(),
    db.certificate.count(), db.contactMessage.count({ where: { read: false } }),
    db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    getLocale(), getMessages(),
  ]);
  const d = a.dashboard;

  const metrics: Metric[] = [
    { href: "/admin/products", label: a.nav.products, value: products, hint: hidden ? fmt(d.hiddenCount, { n: hidden }) : d.allPublished, Icon: Package },
    { href: "/admin/categories", label: a.nav.categories, value: categories, hint: d.categoriesHint, Icon: FolderTree },
    { href: "/admin/services", label: a.nav.services, value: services, hint: d.servicesHint, Icon: Briefcase },
    { href: "/admin/certificates", label: a.nav.certificates, value: certificates, hint: d.certificatesHint, Icon: Award },
    { href: "/admin/messages", label: d.unread, value: unread, hint: unread ? d.unreadHint : d.noUnread, Icon: Mail, attention: unread > 0 },
    { href: "/admin/texts", label: a.nav.texts, value: TEXT_SECTIONS.length, hint: d.textsHint, Icon: Type },
  ];

  return (
    <>
      <PageHeader title={a.nav.dashboard} description={d.description} />

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
        {metrics.map((m) => <li key={m.href}><MetricCard {...m} /></li>)}
      </ul>

      <section aria-labelledby="latest-messages" className="mt-8 rounded-2xl bg-slate-50 p-1.5 ring-1 ring-inset ring-slate-200">
        <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-3.5">
          <div className="flex items-center gap-2.5">
            <h2 id="latest-messages" className="text-[0.95rem] font-semibold text-slate-900">{d.latest}</h2>
            {unread > 0 && <span className="rounded-full bg-slate-900 px-2 text-[11px] leading-5 font-semibold text-white tabular-nums">{fmt(d.newCount, { n: unread })}</span>}
          </div>
          <Link href="/admin/messages" className="group inline-flex items-center gap-1 rounded-md text-sm font-medium text-slate-600 transition-colors duration-150 ease-out hover:text-slate-900">
            {d.viewAll} <ChevronLeft className="size-4 transition-transform duration-150 ease-out ltr:-scale-x-100 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
          {messages.length ? (
            <ul className="divide-y divide-slate-100">
              {messages.map((m) => (
                <li key={m.id}>
                  <Link href={`/admin/messages/${m.id}`} className="flex items-center gap-3 px-4 py-3.5 transition-colors duration-150 ease-out hover:bg-slate-50 sm:gap-4">
                    <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                      {m.name.trim().slice(0, 1)}
                      {!m.read && <span className="absolute -top-0.5 -end-0.5 size-2.5 rounded-full bg-slate-900 ring-2 ring-white" aria-label={d.unreadDot} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className={cn("truncate text-sm", m.read ? "font-medium text-slate-700" : "font-semibold text-slate-900")}>
                          {m.name}{m.company && <span className="font-normal text-slate-400"> · {m.company}</span>}
                        </span>
                        <time dateTime={m.createdAt.toISOString()} className="shrink-0 text-xs text-slate-400 tabular-nums">{m.createdAt.toLocaleDateString(INTL_LOCALE[locale])}</time>
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-slate-500">{m.message}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
              <span className="grid size-11 place-items-center rounded-xl bg-slate-50 text-slate-400 ring-1 ring-slate-200"><Inbox className="size-5" /></span>
              <p className="text-sm font-medium text-slate-700">{d.empty}</p>
              <p className="text-xs text-slate-400">{d.emptyHint}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function MetricCard({ href, label, value, hint, Icon, attention }: Metric) {
  return (
    <Link href={href} className="card group flex h-full min-h-[7.25rem] flex-col justify-between gap-4 rounded-2xl p-4 sm:min-h-[8.5rem] sm:gap-5 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="min-w-0 text-[13px] leading-5 font-medium text-slate-600 sm:text-sm">{label}</span>
        <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-white text-slate-500 sm:size-9 ring-1 ring-slate-200 transition-colors duration-150 ease-out group-hover:text-slate-900 group-hover:ring-slate-300">
          <Icon className="size-[18px]" />
          {attention && <span className="absolute -top-1 -start-1 size-2.5 rounded-full bg-slate-900 ring-2 ring-slate-50" />}
        </span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-2xl leading-none font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">{value}</p>
          <p className="mt-1.5 truncate text-[11px] text-slate-500 sm:mt-2 sm:text-xs">{hint}</p>
        </div>
        <ArrowUpLeft aria-hidden className="size-4 shrink-0 text-slate-300 opacity-0 transition-[opacity,transform,color] duration-150 ease-out ltr:-scale-x-100 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5 group-hover:text-slate-500 group-hover:opacity-100" />
      </div>
    </Link>
  );
}
