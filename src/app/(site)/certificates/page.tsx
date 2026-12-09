import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { CertificateDetail, OrganicDirectory, QualitySystem } from "@/features/certificates";
import { getCertificates } from "@/features/certificates/server/queries";
import { CtaSection } from "@/features/home";
import { getProducts } from "@/features/products/server/queries";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { ButtonLink, PageHero, SectionHeading } from "@/shared/components/ui";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.certs.meta };
}

export default async function CertificatesPage() {
  const [t, certificates, quality, organic] = await Promise.all([getTexts(), getCertificates(), getContent("quality"), getProducts("organic")]);
  const { site: { certs: c, common } } = await getMessages();
  return (
    <>
      <PageHero label={c.heroLabel} title={t["certs.hero.title"]} description={t["certs.hero.description"]}
        image={t["certs.hero.image"]} crumbs={[{ label: c.crumb }]} />

      <section className="bg-primary-950">
        <div className="container-x grid gap-px bg-white/10 md:grid-cols-2">
          {certificates.map((cert) => (
            <a key={cert.id} href={`#${cert.slug}`} className="flex items-center gap-4 bg-primary-950 px-6 py-7 hover:bg-primary-900">
              <ShieldCheck className="size-8 shrink-0 text-secondary-400" />
              <div>
                <p className="text-xs text-white/50">{c.number} · <span dir="ltr">{cert.number}</span></p>
                <p className="mt-1 font-bold text-white"><span dir="ltr">{cert.code}</span></p>
                <p className="mt-1 text-xs text-white/50">{fmt(c.validUntilValue, { date: cert.validUntil })}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-x max-w-4xl">
          <SectionHeading label={c.introLabel} title={c.introTitle} description={t["certs.intro.description"]} />
        </div>
      </section>

      <section className="section-py bg-cream">
        <div className="container-x">
          <SectionHeading label={c.activeLabel} title={c.activeTitle} />
          <div className="mt-12 space-y-6">
            {certificates.map((c) => <CertificateDetail key={c.id} cert={c} />)}
          </div>
        </div>
      </section>

      {organic.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-x">
            <SectionHeading label={c.organicLabel} title={c.organicTitle}
              description={c.organicDesc} />
            <div className="mt-12"><OrganicDirectory products={organic} /></div>
          </div>
        </section>
      )}

      <section id="quality" className="section-py scroll-mt-28 bg-primary-950">
        <div className="container-x">
          <SectionHeading light label={c.qualityLabel} title={c.qualityTitle} />
          <div className="mt-12"><QualitySystem items={quality} /></div>
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <SectionHeading label={c.docsLabel} title={c.docsTitle}
            description={c.docsDesc} />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" arrow>{common.contactUs}</ButtonLink>
            <ButtonLink href={t["site.catalogUrl"]} variant="outline">{common.catalog}</ButtonLink>
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
