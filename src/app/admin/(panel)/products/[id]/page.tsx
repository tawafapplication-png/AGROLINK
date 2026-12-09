import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteProduct } from "@/features/products/admin/actions";
import { ProductForm } from "@/features/products/admin/product-form";
import { getCategories, getProductById } from "@/features/products/server/queries";
import { fmt } from "@/shared/i18n/config";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const [product, locale, { admin: a }] = await Promise.all([getProductById((await params).id), getLocale(), getMessages()]);
  return { title: product ? fmt(a.common.editTitle, { name: localize(product, locale, ["name"]).name }) : a.common.notFound };
}

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const [product, categories, locale, { admin: a }] = await Promise.all([getProductById((await params).id), getCategories(), getLocale(), getMessages()]);
  if (!product) notFound();
  return (
    <>
      <PageHeader title={localize(product, locale, ["name"]).name} back={{ href: "/admin/products", label: a.nav.products }}>
        <Link href={`/products/${product.slug}`} target="_blank" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-white">
          <ExternalLink className="size-4" /> {a.common.view}
        </Link>
        <DeleteButton action={deleteProduct} id={product.id} label={a.products.deleteOne} />
      </PageHeader>
      <ProductForm product={product} categories={categories} />
    </>
  );
}
