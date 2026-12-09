import Link from "next/link";
import { PageHeader } from "@/features/admin";
import { ProductForm } from "@/features/products/admin/product-form";
import { getCategories } from "@/features/products/server/queries";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.products.new };
}

export default async function NewProduct() {
  const [categories, { admin: a }] = await Promise.all([getCategories(), getMessages()]);
  return (
    <>
      <PageHeader title={a.products.new} back={{ href: "/admin/products", label: a.nav.products }} />
      {categories.length ? <ProductForm categories={categories} />
        : <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">{a.products.needCategory} <Link href="/admin/categories/new" className="font-semibold underline">{a.products.categoriesPage}</Link>.</p>}
    </>
  );
}
