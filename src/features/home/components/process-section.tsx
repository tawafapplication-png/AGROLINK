import { ProcessSteps } from "@/features/about";
import { getContent, getTexts } from "@/features/site-content/server/queries";
import { ButtonLink, SectionHeading } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function ProcessSection() {
  const [t, items] = await Promise.all([getTexts(), getContent("process")]);
  const m = await getMessages();
  return (
    <section className="border-y border-gray-200 bg-cream py-20">
      <div className="container-x">
        <SectionHeading label={m.site.home.processLabel} title={t["home.process.title"]}>
          <ButtonLink href="/about" variant="outline" arrow>{m.site.common.learnMore}</ButtonLink>
        </SectionHeading>
        <div className="mt-12"><ProcessSteps items={items} /></div>
      </div>
    </section>
  );
}
