import { getContent, getTexts } from "@/features/site-content/server/queries";
import { AppImage } from "@/shared/components/app-image";
import { ButtonLink, StatsGrid } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function HeroSection() {
  const [t, stats, m] = await Promise.all([getTexts(), getContent("stats"), getMessages()]);
  return (
    <section className="relative isolate overflow-hidden bg-primary-950">
      <AppImage src={t["home.hero.image"]} alt="" fill priority className="-z-10 object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950 via-primary-950/65 to-primary-950/15" />
      {/* soft brand glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-secondary-500/10 blur-3xl" />

      <div className="container-x flex min-h-[calc(100svh-72px)] flex-col justify-end pt-32 pb-10 lg:pb-14">
        <div className="max-w-3xl">
          <span className="section-label section-label-light animate-fade-up">{t["home.hero.label"]}</span>
          <h1 className="animate-fade-up text-4xl font-bold leading-tight tracking-tight text-white [animation-delay:80ms] md:text-6xl md:leading-[1.12]">
            {t["home.hero.title"]}
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-8 text-white/75 [animation-delay:160ms]">{t["home.hero.description"]}</p>
          <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
            <ButtonLink href="/products" variant="secondary" arrow>{m.site.home.heroPortfolio}</ButtonLink>
            <ButtonLink href="/contact" variant="ghost-light">{m.site.home.heroWork}</ButtonLink>
          </div>
        </div>
        <StatsGrid stats={stats} light className="mt-16 lg:mt-20" />
      </div>
    </section>
  );
}
