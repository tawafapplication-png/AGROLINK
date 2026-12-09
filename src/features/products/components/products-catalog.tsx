import { getCategories, getProducts, getProductStats } from "../server/queries";
import { CategoryFilter } from "./category-filter";
import { ProductCard } from "./product-card";
import { getMessages } from "@/shared/i18n/server";


export async function ProductsCatalog({ filter }: { filter?: string }) {
  const [list, categories, stats] = await Promise.all([getProducts(filter), getCategories(), getProductStats()]);
  const m = await getMessages();
  return (
    <>
      <CategoryFilter active={filter} categories={categories} organicCount={stats.organic} />
      <section className="section-py bg-gray-50">
        <div className="container-x">
          {list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <p className="py-16 text-center text-gray-500">{m.site.products.empty}</p>
          )}
        </div>
      </section>
    </>
  );
}
