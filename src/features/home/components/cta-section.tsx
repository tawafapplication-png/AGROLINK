import { getTexts } from "@/features/site-content/server/queries";
import { AppImage } from "@/shared/components/app-image";
import { ButtonLink } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function CtaSection() {
  const [t, m] = await Promise.all([getTexts(), getMessages()]);
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-3xl px-6 py-20 text-center shadow-xl md:px-12 md:py-24">
          <AppImage src={t["cta.image"]} alt="" fill className="-z-10 object-cover" sizes="(min-width:1280px) 1216px, 100vw" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-950/90 via-primary-950/80 to-primary-900/70" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-secondary-500/15 blur-3xl" />
          <span className="section-label section-label-light">{t["site.nameLatin"]}</span>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl md:leading-tight">{t["cta.title"]}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">{t["cta.description"]}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="secondary" arrow>{m.site.common.contactUs}</ButtonLink>
            <ButtonLink href="/products" variant="ghost-light">{m.site.home.ctaBrowse}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
