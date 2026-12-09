import { CertificateCard } from "@/features/certificates";
import { getCertificates } from "@/features/certificates/server/queries";
import { getProductStats } from "@/features/products/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { ButtonLink } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";


export async function CertificationSection() {
  const [t, certificates, stats] = await Promise.all([getTexts(), getCertificates(), getProductStats()]);
  const { site: { home: h, common } } = await getMessages();
  return (
    <section id="certification" className="section-py scroll-mt-28 bg-primary-950">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="section-label section-label-light">{h.certLabel}</span>
          <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">{t["home.cert.title"]}</h2>
          <p className="mt-5 leading-8 text-white/65">{t["home.cert.description"]}</p>
          <dl className="mt-10 flex gap-12">
            <div><dd className="text-4xl font-bold text-secondary-400">{stats.total}</dd><dt className="mt-1 text-sm text-white/50">{h.certProducts}</dt></div>
            <div><dd className="text-4xl font-bold text-secondary-400">{stats.organic}</dd><dt className="mt-1 text-sm text-white/50">{common.organicCertified}</dt></div>
          </dl>
          <ButtonLink href="/certificates" variant="ghost-light" arrow className="mt-10">{h.certButton}</ButtonLink>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {certificates.map((c) => <CertificateCard key={c.id} cert={c} dark />)}
        </div>
      </div>
    </section>
  );
}
