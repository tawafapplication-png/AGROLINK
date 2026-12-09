import { WhyUsGrid } from "@/features/about";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { ButtonLink, SectionHeading } from "@/shared/components/ui";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function WhyUsSection() {
  const [t, items] = await Promise.all([getTexts(), getContent("reasons")]);
  const m = await getMessages();
  return (
    <section className="section-py bg-primary-950">
      <div className="container-x">
        <SectionHeading light label={t["site.nameLatin"]} title={fmt(m.site.home.whyTitle, { name: t["site.name"] })} description={t["home.why.description"]}>
          <ButtonLink href="/about" variant="ghost-light" arrow>{m.site.common.learnMore}</ButtonLink>
        </SectionHeading>
        <div className="mt-14"><WhyUsGrid items={items} /></div>
      </div>
    </section>
  );
}
