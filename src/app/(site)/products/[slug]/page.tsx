import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductBreadcrumb, ProductDetails } from "@/features/products";
import { getProductBySlug } from "@/features/products/server/queries";
import { getMessages } from "@/shared/i18n/server";


type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  return { title: product?.name ?? (await getMessages()).site.products.notFound, description: product?.summary };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  return (
    <>
      <ProductBreadcrumb product={product} />
      <ProductDetails product={product} />
    </>
  );
}
