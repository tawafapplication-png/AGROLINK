import { AppImage } from "@/shared/components/app-image";
import { Check } from "lucide-react";
import { ButtonLink, SectionHeading } from "@/shared/components/ui";
import { CertificateCard } from "@/features/certificates/components/certificate-card";
import { getCertificates } from "@/features/certificates/server/queries";
import type { Product } from "../types";
import { getRelatedProducts } from "../server/queries";
import { OrganicBadge } from "./organic-badge";
import { SupplyChainBadges } from "./supply-chain-badges";
import { ProductCard } from "./product-card";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function ProductDetails({ product }: { product: Product }) {
  const [related, certificates] = await Promise.all([getRelatedProducts(product), getCertificates()]);
  const { site: { products: p } } = await getMessages();
  return (
    <>
      <section className="section-py">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div className="card relative aspect-[4/3]">
            <AppImage src={product.image} alt={product.name} fill priority className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
            {product.organic && <div className="absolute top-4 end-4"><OrganicBadge /></div>}
          </div>
          <div>
            <span className="section-label">{product.category.name}</span>
            <h1 className="text-4xl font-bold">{product.name}</h1>
            {product.core && <div className="mt-4"><SupplyChainBadges /></div>}
            <p className="mt-6 text-lg leading-8 text-gray-600">{product.summary}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-2 text-sm font-semibold text-primary-800">
              <Check className="size-4" /> {product.highlight}
            </p>

            <h2 className="mt-10 mb-3 text-sm font-bold text-gray-900">{p.specs}</h2>
            <table className="w-full text-sm">
              <tbody>
                {product.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <th className="py-3 text-start font-medium text-gray-500">{k}</th>
                    <td className="py-3 text-gray-900">{v}</td>
                  </tr>
                ))}
                <tr className="border-b border-gray-100">
                  <th className="py-3 text-start font-medium text-gray-500">{p.moq}</th>
                  <td className="py-3">{product.moq}</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <th className="py-3 text-start font-medium text-gray-500">{p.packaging}</th>
                  <td className="py-3">{product.packaging}</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?product=${product.slug}`} arrow>{p.quote}</ButtonLink>
              <ButtonLink href="/products" variant="outline">{p.allProducts}</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="section-py bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <SectionHeading label={p.certLabel} title={p.certTitle}
            description={fmt(product.organic ? p.certDescOrganic : p.certDesc, { name: product.name })} />
          <div className="grid gap-6 sm:grid-cols-2">
            {certificates.filter((c) => product.organic || c.slug !== "eu-organic").map((c) => <CertificateCard key={c.id} cert={c} />)}
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-x">
            <h2 className="mb-8 text-2xl font-bold">{p.related}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
