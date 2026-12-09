import { ServiceList } from "@/features/services";
import { getServices } from "@/features/services/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { ButtonLink } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function ServicesSection() {
  const [t, services] = await Promise.all([getTexts(), getServices()]);
  const m = await getMessages();
  return (
    <section className="section-py bg-cream">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <span className="section-label">{m.site.home.servicesLabel}</span>
          <h2 className="text-3xl font-bold md:text-4xl">{m.site.home.servicesTitle}</h2>
          <p className="mt-5 leading-8 text-gray-600">{t["home.services.description"]}</p>
          <ButtonLink href="/services" arrow className="mt-8">{m.site.common.readMore}</ButtonLink>
        </div>
        <ServiceList services={services} />
      </div>
    </section>
  );
}
