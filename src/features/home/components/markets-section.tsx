import { getContent, getTexts } from "@/features/site-content/server/queries";
import { ButtonLink, SectionHeading, StatsGrid } from "@/shared/components/ui";
import { RegionGrid } from "./region-grid";
import { getMessages } from "@/shared/i18n/server";


export async function MarketsSection() {
  const [t, regions, stats] = await Promise.all([getTexts(), getContent("regions"), getContent("stats")]);
  const m = await getMessages();
  return (
    <section className="section-py bg-cream">
      <div className="container-x">
        <SectionHeading label={m.site.home.marketsLabel} title={t["home.markets.title"]} description={t["home.markets.description"]}>
          <ButtonLink href="/contact" arrow>{m.site.common.contactUs}</ButtonLink>
        </SectionHeading>
        <div className="mt-14"><RegionGrid items={regions} /></div>
        <StatsGrid stats={stats} className="mt-10" />
      </div>
    </section>
  );
}
