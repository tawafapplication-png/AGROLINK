import type { Metadata } from "next";
import { ContactForm, ContactInfo, ContactStrip } from "@/features/contact";
import { getProducts } from "@/features/products/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { PageHero } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.contact.meta };
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const [{ product }, t, products, m] = await Promise.all([searchParams, getTexts(), getProducts(), getMessages()]);
  return (
    <>
      <PageHero title={t["contact.hero.title"]} description={t["contact.hero.description"]}
        image={t["contact.hero.image"]} crumbs={[{ label: t["contact.hero.title"] }]} />
      <ContactStrip t={t} />
      <section className="section-py bg-white">
        <div className="container-x">
          <span className="section-label">{m.site.contact.label}</span>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{m.site.contact.title}</h2>
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <ContactForm products={products.map((p) => ({ slug: p.slug, name: p.name }))} defaultProduct={product} />
            <ContactInfo t={t} />
          </div>
        </div>
      </section>
    </>
  );
}
