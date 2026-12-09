import Link from "next/link";
import { AppImage } from "@/shared/components/app-image";
import type { CategoryWithCount } from "../types";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function CategoryOverview({ categories, total }: { categories: CategoryWithCount[]; total: number }) {
  const { site: { products: p, common } } = await getMessages();
  return (
    <section className="border-b border-gray-200 bg-white py-10">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <span className="section-label !mb-0">{p.overview}</span>
          <span className="text-sm text-gray-400">{fmt(common.productsCount, { n: total })}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link key={c.id} href={`/products?category=${c.slug}`} scroll={false} className="card group">
              <div className="relative aspect-[4/3] bg-gray-100">
                <AppImage src={c.cover} alt="" fill className="object-cover" sizes="200px" />
              </div>
              <div className="p-3">
                <h3 className="font-bold group-hover:text-primary-700">{c.name}</h3>
                <p className="text-xs text-gray-400">{fmt(common.productsCount, { n: c.count })}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
