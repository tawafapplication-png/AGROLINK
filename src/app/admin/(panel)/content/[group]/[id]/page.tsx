import { notFound } from "next/navigation";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteContentItem } from "@/features/site-content/admin/actions";
import { ContentItemForm } from "@/features/site-content/admin/content-item-form";
import { getContentGroup } from "@/features/site-content/registry";
import { getContentItem } from "@/features/site-content/server/queries";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ group: string; id: string }> }) {
  const [{ group: slug, id }, locale, { admin: a }] = await Promise.all([params, getLocale(), getMessages()]);
  const [group, item] = [getContentGroup(slug), await getContentItem(id)];
  return { title: group && item ? `${group.title[locale]}: ${localize(item, locale, ["title"]).title}` : a.common.notFound };
}

export default async function EditContentItem({ params }: { params: Promise<{ group: string; id: string }> }) {
  const [{ group: slug, id }, locale] = await Promise.all([params, getLocale()]);
  const group = getContentGroup(slug);
  const item = await getContentItem(id);
  if (!group || !item || item.group !== slug) notFound();
  return (
    <>
      <PageHeader title={localize(item, locale, ["title"]).title} back={{ href: `/admin/content/${slug}`, label: group.title[locale] }}>
        <DeleteButton action={deleteContentItem} id={item.id} />
      </PageHeader>
      <ContentItemForm group={group} item={item} />
    </>
  );
}
