import type { Metadata } from "next";
import { CategoryOverview, ProductsCatalog } from "@/features/products";
import { getCategoriesWithCounts, getProductStats } from "@/features/products/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { PageHero } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.products.meta };
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const [t, categories, stats, m] = await Promise.all([getTexts(), getCategoriesWithCounts(), getProductStats(), getMessages()]);
  const filter = category === "organic" || categories.some((c) => c.slug === category) ? category : undefined;

  return (
    <>
      <PageHero title={t["products.hero.title"]} description={t["products.hero.description"]}
        image={t["products.hero.image"]} crumbs={[{ label: m.site.products.crumb }]} />
      <CategoryOverview categories={categories} total={stats.total} />
      <ProductsCatalog filter={filter} />
    </>
  );
}
