import { AppImage } from "@/shared/components/app-image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Product } from "../types";
import { getMessages } from "@/shared/i18n/server";

import { OrganicBadge } from "./organic-badge";

/** بطاقة مختصرة لصفحة الكتالوج */
export async function ProductCard({ product }: { product: Product }) {
  const { site: { products: p } } = await getMessages();
  return (
    <Link href={`/products/${product.slug}`} className="card group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <AppImage src={product.image} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" sizes="(min-width:1024px) 25vw, 50vw" />
        {product.organic && <div className="absolute top-3 end-3"><OrganicBadge /></div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold text-primary-600">{product.category.name}</span>
        <h3 className="mt-1 text-lg font-bold">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{product.summary}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary-700">
          {p.details}
          <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
