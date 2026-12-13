import Link from "next/link";
import { Leaf } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import type { Category } from "../types";
import { getMessages } from "@/shared/i18n/server";


export async function CategoryFilter({ active, categories, organicCount }: { active?: string; categories: Category[]; organicCount: number }) {
  const { site: { products: p, common } } = await getMessages();
  const chip = "rounded-full border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap";
  const off = "border-gray-300 text-gray-700 hover:border-primary-700 hover:text-primary-700";
  const on = "border-primary-700 bg-primary-700 text-white";
  return (
    <div className="sticky top-[72px] z-30 border-b border-gray-200 bg-white/95 py-5 backdrop-blur">
      <div className="container-x flex gap-2 overflow-x-auto">
        <Link href="/products" scroll={false} className={cn(chip, !active ? on : off)}>{p.all}</Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/products?category=${c.slug}`} scroll={false} className={cn(chip, active === c.slug ? on : off)}>
            {c.name}
          </Link>
        ))}
        <Link href="/products?category=organic" scroll={false}
          className={cn(chip, "inline-flex items-center gap-1.5",
            active === "organic" ? "border-secondary-500 bg-secondary-500 text-gray-900" : "border-secondary-300 text-secondary-700 hover:border-secondary-500")}>
          <Leaf className="size-3.5" /> {common.organicCertified}
          <span className="text-xs opacity-70">{organicCount}</span>
        </Link>
      </div>
    </div>
  );
}
