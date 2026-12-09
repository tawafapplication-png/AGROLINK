import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Product } from "../types";
import { getMessages } from "@/shared/i18n/server";


export async function ProductBreadcrumb({ product }: { product: Product }) {
  const { site: { common, products: p } } = await getMessages();
  const crumbs = [
    { label: common.home, href: "/" },
    { label: p.crumb, href: "/products" },
    { label: product.category.name, href: `/products?category=${product.category.slug}` },
  ];
  return (
    <div className="border-b border-gray-200 bg-gray-50 pt-8 pb-4">
      <nav aria-label={common.breadcrumb} className="container-x flex flex-wrap items-center gap-2 text-xs text-gray-500">
        {crumbs.map((c) => (
          <span key={c.href} className="flex items-center gap-2">
            <Link href={c.href} className="hover:text-primary-700">{c.label}</Link>
            <ChevronLeft className="size-3 ltr:-scale-x-100" />
          </span>
        ))}
        <span className="font-semibold text-gray-900">{product.name}</span>
      </nav>
    </div>
  );
}
