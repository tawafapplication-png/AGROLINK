import { notFound } from "next/navigation";
import { PageHeader } from "@/features/admin";
import { ContentItemForm } from "@/features/site-content/admin/content-item-form";
import { getContentGroup } from "@/features/site-content/registry";
import { getContent } from "@/features/site-content/server/queries";
import { fmt } from "@/shared/i18n/config";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }) {
  const [{ group: slug }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  const group = getContentGroup(slug);
  return { title: group ? fmt(a.content.newItemTitle, { group: group.title[locale] }) : a.common.notFound };
}

export default async function NewContentItem({ params }: { params: Promise<{ group: string }> }) {
  const [{ group: slug }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  const group = getContentGroup(slug);
  if (!group) notFound();
  const items = await getContent(slug);
  const nextOrder = items.length ? Math.max(...items.map((i) => i.order)) + 1 : 0;
  return (
    <>
      <PageHeader title={fmt(a.content.newItemTitle, { group: group.title[locale] })} back={{ href: `/admin/content/${slug}`, label: group.title[locale] }} />
      <ContentItemForm group={group} nextOrder={nextOrder} />
    </>
  );
}
