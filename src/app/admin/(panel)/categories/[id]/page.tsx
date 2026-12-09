import { notFound } from "next/navigation";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteCategory } from "@/features/products/admin/actions";
import { CategoryForm } from "@/features/products/admin/category-form";
import { getCategoryById } from "@/features/products/server/queries";
import { fmt } from "@/shared/i18n/config";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const [category, locale, { admin: a }] = await Promise.all([getCategoryById((await params).id), getLocale(), getMessages()]);
  return { title: category ? fmt(a.categories.editTitle, { name: localize(category, locale, ["name"]).name }) : a.common.notFound };
}

export default async function EditCategory({ params }: { params: Promise<{ id: string }> }) {
  const [category, locale, { admin: a }] = await Promise.all([getCategoryById((await params).id), getLocale(), getMessages()]);
  if (!category) notFound();
  return (
    <>
      <PageHeader title={localize(category, locale, ["name"]).name} back={{ href: "/admin/categories", label: a.nav.categories }}>
        <DeleteButton action={deleteCategory} id={category.id} label={a.categories.deleteOne} />
      </PageHeader>
      <CategoryForm category={category} />
    </>
  );
}
