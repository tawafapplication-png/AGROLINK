import { notFound } from "next/navigation";
import { DataTable, DeleteButton, Flash, PageHeader, type Column } from "@/features/admin";
import { deleteContentItem } from "@/features/site-content/admin/actions";
import { MoveButtons } from "@/features/site-content/admin/move-buttons";
import { getContentGroup } from "@/features/site-content/registry";
import { getContent, type ContentItem } from "@/features/site-content/server/queries";
import { DynamicIcon } from "@/shared/components/dynamic-icon";
import { fmt } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }) {
  const [{ group }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  return { title: getContentGroup(group)?.title[locale] ?? a.common.notFound };
}

export default async function ContentGroupPage({ params, searchParams }: { params: Promise<{ group: string }>; searchParams: Promise<{ status?: string }> }) {
  const [{ group: slug }, { status }, locale, { admin: a }] = await Promise.all([params, searchParams, getLocale(), getMessages()]);
  const group = getContentGroup(slug);
  if (!group) notFound();
  const rows = await getContent(slug);
  const f = group.fields;
  const columns: Column<ContentItem>[] = [];
  if (f.icon) columns.push({ header: "", cell: (r) => <DynamicIcon name={r.icon} className="size-5 text-primary-700" />, className: "w-10" });
  columns.push({ header: f.title[locale], cell: (r) => <span className="font-semibold">{r.title}</span> });
  if (f.extra) columns.push({ header: f.extra[locale], cell: (r) => r.extra });
  if (f.text) columns.push({ header: f.text[locale], cell: (r) => <span className="line-clamp-2 text-gray-500">{r.text}</span> });
  return (
    <>
      <PageHeader title={group.title[locale]} description={fmt(a.content.usedIn, { pages: group.usedIn[locale] })} back={{ href: "/admin/content", label: a.nav.content }}
        newHref={`/admin/content/${slug}/new`} newLabel={a.content.newItem} />
      <Flash status={status} />
      <DataTable<ContentItem>
        rows={rows}
        columns={columns}
        editHref={(r) => `/admin/content/${slug}/${r.id}`}
        actions={(r) => <><MoveButtons id={r.id} /><DeleteButton action={deleteContentItem} id={r.id} /></>}
      />
    </>
  );
}
