import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CoreProductCard } from "@/features/products";
import { getCoreProducts, getProductStats } from "@/features/products/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { SectionHeading } from "@/shared/components/ui";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function CoreProductsSection() {
  const [t, core, stats] = await Promise.all([getTexts(), getCoreProducts(), getProductStats()]);
  const { site: { home: h, common } } = await getMessages();
  return (
    <section className="section-py bg-white">
      <div className="container-x">
        <SectionHeading label={t["home.core.label"]} title={t["home.core.title"]} description={t["home.core.description"]}>
          <div className="flex overflow-hidden rounded-lg text-xs font-bold">
            <span className="bg-secondary-500 px-4 py-2.5 text-gray-900">{common.production}</span>
            <span className="bg-primary-600 px-4 py-2.5 text-white">{common.processing}</span>
            <span className="bg-primary-900 px-4 py-2.5 text-white">{common.export}</span>
          </div>
        </SectionHeading>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {core.map((p) => <CoreProductCard key={p.id} product={p} />)}
          <Link href="/products" className="group flex flex-col justify-between rounded-lg bg-primary-950 p-8 text-white">
            <div>
              <span className="section-label section-label-light">{h.coreFull}</span>
              <h3 className="text-3xl font-bold leading-snug">{h.coreBrowse}</h3>
              <span className="mt-8 grid size-12 place-items-center rounded-lg border border-white/30 transition group-hover:bg-white group-hover:text-primary-950">
                <ArrowLeft className="size-5 ltr:-scale-x-100" />
              </span>
            </div>
            <p className="mt-10 text-sm text-white/50">{fmt(common.productsCount, { n: stats.total })}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
