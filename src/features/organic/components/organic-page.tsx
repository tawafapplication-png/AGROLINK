import { Leaf, ShieldCheck, Sprout } from "lucide-react";
import { CertificateCard } from "@/features/certificates";
import { getCertificates } from "@/features/certificates/server/queries";
import { CtaSection } from "@/features/home";
import { ProductCard } from "@/features/products";
import { getProducts } from "@/features/products/server/queries";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { AppImage } from "@/shared/components/app-image";
import { ButtonLink, PageHero, SectionHeading } from "@/shared/components/ui";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function OrganicPage() {
  const [t, organic, certs, process, reasons] = await Promise.all([
    getTexts(), getProducts("organic"), getCertificates(), getContent("organicProcess"), getContent("organicReasons"),
  ]);
  const { site: { organic: o, common, products } } = await getMessages();
  const euCert = certs.find((c) => c.slug === "eu-organic") ?? certs[0];
  return (
    <>
      <PageHero label={o.heroLabel} title={t["organic.hero.title"]} image={t["organic.hero.image"]} description={t["organic.hero.description"]}
        crumbs={[{ label: products.crumb, href: "/products" }, { label: t["organic.hero.title"] }]} />

      <section className="section-py bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="section-label">{o.philosophyLabel}</span>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t["organic.philosophy.title"]}</h2>
            <p className="mt-6 leading-8 text-gray-600">{t["organic.philosophy.text"]}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg bg-secondary-100 px-3 py-2 font-semibold text-secondary-800"><Leaf className="size-4" />{o.noPesticides}</span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-2 font-semibold text-primary-800"><Sprout className="size-4" />{o.naturalCycles}</span>
              {euCert && <span className="inline-flex items-center gap-2 rounded-lg bg-earth-100 px-3 py-2 font-semibold text-earth-700" dir="ltr"><ShieldCheck className="size-4" />{euCert.code}</span>}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <AppImage src={t["organic.philosophy.image"]} alt="" fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {euCert && (
        <section className="section-py bg-cream">
          <div className="container-x grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="section-label">{o.certLabel}</span>
              <h2 className="text-3xl font-bold md:text-4xl">{o.certTitle}</h2>
              <p className="mt-6 leading-8 text-gray-600">{t["organic.cert.text"]}</p>
              <ButtonLink href={`/certificates#${euCert.slug}`} variant="outline" arrow className="mt-8">{o.certDetails}</ButtonLink>
            </div>
            <div className="mx-auto w-full max-w-xs"><CertificateCard cert={euCert} /></div>
          </div>
        </section>
      )}

      <section className="section-py bg-white">
        <div className="container-x">
          <SectionHeading label={o.portfolioLabel} title={o.portfolioTitle}
            description={o.portfolioDesc} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {organic.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section-py bg-primary-950">
        <div className="container-x">
          <SectionHeading light label={o.processLabel} title={o.processTitle} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.id} className="bg-primary-950 p-8">
                <span className="text-sm font-bold text-secondary-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-py bg-cream">
        <div className="container-x">
          <SectionHeading label={fmt(o.whyLabel, { name: t["site.name"] })} title={o.whyTitle} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map((r, i) => (
              <article key={r.id} className="card p-8">
                <span className="text-3xl font-bold text-secondary-500">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-8 rounded-lg bg-secondary-100 p-10 md:flex-row md:items-center md:p-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold md:text-3xl">{o.ctaTitle}</h2>
            <p className="mt-3 leading-8 text-gray-700">{o.ctaText}</p>
          </div>
          <ButtonLink href="/contact" arrow>{common.contactUs}</ButtonLink>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
