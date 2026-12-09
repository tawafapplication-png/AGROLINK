import { AppImage } from "@/shared/components/app-image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Product } from "../types";
import { getMessages } from "@/shared/i18n/server";

import { OrganicBadge } from "./organic-badge";
import { SupplyChainBadges } from "./supply-chain-badges";

/** بطاقة مفصلة تُستخدم في قسم "محفظة المنتجات الأساسية" بالصفحة الرئيسية */
export async function CoreProductCard({ product }: { product: Product }) {
  const { site: { products: p } } = await getMessages();
  return (
    <article className="card flex flex-col">
      <div className="relative aspect-[4/3]">
        <AppImage src={product.image} alt={product.name} fill className="object-cover" sizes="(min-width:1024px) 33vw, 100vw" />
        {product.organic && <div className="absolute top-3 end-3"><OrganicBadge /></div>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold text-primary-600">{product.category.name}</span>
        <h3 className="mt-1 text-xl font-bold">{product.name}</h3>
        <div className="mt-3"><SupplyChainBadges /></div>
        <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-600">{product.highlight}</p>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="text-xs text-gray-400">{p.moq}</dt>
            <dd className="mt-0.5 text-gray-700">{product.moq}</dd>
          </div>
          <div>
            <dt className="text-xs text-gray-400">{p.packaging}</dt>
            <dd className="mt-0.5 text-gray-700">{product.packaging}</dd>
          </div>
        </dl>
        <Link href={`/products/${product.slug}`} className="group/link mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary-700 hover:text-primary-800">
          {p.details}
          <ArrowLeft className="size-4 transition-transform ltr:-scale-x-100 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
