import type { Metadata } from "next";
import { AboutIntro, CompanyInfo, HistoryTimeline, MissionVision, ProcessSteps, ValuesGrid } from "@/features/about";
import { CertificateCard } from "@/features/certificates";
import { getCertificates } from "@/features/certificates/server/queries";
import { CtaSection } from "@/features/home";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { PageHero, SectionHeading, StatsGrid } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.about.meta };
}

export default async function AboutPage() {
  const [t, stats, process, history, values, certificates] = await Promise.all([
    getTexts(), getContent("stats"), getContent("process"), getContent("history"), getContent("values"), getCertificates(),
  ]);
  const { site: { about: a } } = await getMessages();
  const years = history.length ? `${history[0].title} – ${history[history.length - 1].title}` : a.historyTitle;
  return (
    <>
      <PageHero title={t["about.hero.title"]} description={t["about.hero.description"]} image={t["about.hero.image"]} crumbs={[{ label: t["about.hero.title"] }]} />
      <section className="bg-primary-950 py-10 md:py-12"><div className="container-x"><StatsGrid stats={stats} light /></div></section>

      <section className="section-py bg-cream"><div className="container-x"><AboutIntro t={t} stats={stats} certCode={certificates[0]?.code} withCta={false} withStats={false} /></div></section>

      <section className="section-py bg-white">
        <div className="container-x">
          <SectionHeading label={a.processLabel} title={a.processTitle}
            description={a.processDesc} />
          <div className="mt-12"><ProcessSteps items={process} /></div>
        </div>
      </section>

      <section id="history" className="section-py scroll-mt-28 border-t border-gray-100 bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading label={years} title={a.historyTitle} description={t["about.history.description"]} />
          <HistoryTimeline items={history} />
        </div>
      </section>

      <section className="section-py bg-cream"><div className="container-x"><MissionVision mission={t["about.mission"]} vision={t["about.vision"]} /></div></section>

      <section className="section-py bg-white">
        <div className="container-x">
          <SectionHeading label={a.valuesLabel} title={a.valuesTitle} description={a.valuesDesc} />
          <div className="mt-12"><ValuesGrid items={values} /></div>
        </div>
      </section>

      <section className="section-py bg-cream">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading label={a.companyLabel} title={a.companyTitle} />
          <CompanyInfo t={t} />
        </div>
      </section>

      <section id="certificates" className="section-py scroll-mt-28 bg-white">
        <div className="container-x">
          <SectionHeading label={a.certsLabel} title={a.certsTitle}
            description={a.certsDesc} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:w-2/3">
            {certificates.map((c) => <CertificateCard key={c.id} cert={c} />)}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
