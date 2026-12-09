import { ShieldCheck } from "lucide-react";
import type { ContentItem, Texts } from "@/features/site-content/server/queries";
import { AppImage } from "@/shared/components/app-image";
import { ButtonLink, StatsGrid } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function AboutIntro({ t, stats, certCode, withCta = true, withStats = true }: {
  t: Texts; stats: ContentItem[]; certCode?: string; withCta?: boolean; withStats?: boolean;
}) {
  const { site: { about: a, common } } = await getMessages();
  return (
    <div>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <AppImage src={t["about.intro.image"]} alt="" fill className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
          {certCode && (
            <div className="absolute -bottom-6 end-6 flex items-center gap-3 rounded-lg bg-white p-4 shadow-xl">
              <ShieldCheck className="size-8 text-primary-700" />
              <div>
                <p className="text-xs text-gray-500">{a.introCert}</p>
                <p className="font-bold" dir="ltr">{certCode}</p>
              </div>
            </div>
          )}
        </div>
        <div>
          <span className="section-label">{a.introLabel}</span>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">{t["about.intro.title"]}</h2>
          <p className="mt-6 leading-8 text-gray-600">{t["about.intro.p1"]}</p>
          <p className="mt-4 leading-8 text-gray-600">{t["about.intro.p2"]}</p>
          {withCta && (
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about" arrow>{common.learnMore}</ButtonLink>
              <ButtonLink href="/contact" variant="outline">{common.contactUs}</ButtonLink>
            </div>
          )}
        </div>
      </div>
      {withStats && <StatsGrid stats={stats} className="mt-20" />}
    </div>
  );
}
