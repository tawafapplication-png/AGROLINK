import { AboutIntro } from "@/features/about";
import { getCertificates } from "@/features/certificates/server/queries";
import { getContent, getTexts } from "@/features/site-content/server/queries";

export async function AboutSection() {
  const [t, stats, certs] = await Promise.all([getTexts(), getContent("stats"), getCertificates()]);
  return (
    <section className="section-py overflow-hidden bg-white">
      <div className="container-x"><AboutIntro t={t} stats={stats} certCode={certs[0]?.code} /></div>
    </section>
  );
}
