import type { Metadata } from "next";
import { CtaSection } from "@/features/home";
import { IncotermsGrid, ServiceSections, ServicesDetailed, WorkflowSteps } from "@/features/services";
import { getServices } from "@/features/services/server/queries";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { PageHero, SectionHeading } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.services.meta };
}

export default async function ServicesPage() {
  const [t, services, incoterms, workflow] = await Promise.all([getTexts(), getServices(), getContent("incoterms"), getContent("workflow")]);
  const { site: { services: s } } = await getMessages();
  return (
    <>
      <PageHero title={t["services.hero.title"]} description={t["services.hero.description"]}
        image={t["services.hero.image"]} crumbs={[{ label: t["services.hero.title"] }]} />

      <section className="section-py bg-white">
        <div className="container-x">
          <SectionHeading label={s.label} title={t["services.intro.title"]} description={t["services.intro.description"]} />
          <div className="mt-12"><ServicesDetailed services={services} /></div>
        </div>
      </section>

      <ServiceSections services={services} />

      {incoterms.length > 0 && (
        <section className="section-py bg-white">
          <div className="container-x">
            <SectionHeading label={s.incotermsLabel} title={s.incotermsTitle}
              description={s.incotermsDesc} />
            <div className="mt-12"><IncotermsGrid items={incoterms} /></div>
          </div>
        </section>
      )}

      {workflow.length > 0 && (
        <section className="section-py bg-primary-950">
          <div className="container-x">
            <SectionHeading light label={s.workflowLabel} title={s.workflowTitle} />
            <div className="mt-12"><WorkflowSteps items={workflow} /></div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
