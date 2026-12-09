import { getTexts } from "@/features/site-content/server/queries";
import { PageHero } from "@/shared/components/ui";
import type { LegalDoc } from "../types";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";


export async function LegalPage({ doc }: { doc: LegalDoc }) {
  const [t, m] = await Promise.all([getTexts(), getMessages()]);
  return (
    <>
      <PageHero title={doc.title} image={t["about.hero.image"]} crumbs={[{ label: doc.title }]} />
      <section className="section-py bg-white">
        <div className="container-x max-w-3xl">
          <p className="text-sm text-gray-400">{fmt(m.site.legal.updated, { date: doc.updated })}</p>
          <p className="mt-4 text-lg leading-8 text-gray-700">{doc.intro}</p>
          <ol className="mt-12 space-y-10">
            {doc.sections.map((s, i) => (
              <li key={i} className="border-t border-gray-100 pt-8">
                <h2 className="flex items-baseline gap-4 text-xl font-bold">
                  <span className="text-sm text-primary-600">{String(i + 1).padStart(2, "0")}</span>{s.title}
                </h2>
                <div className="mt-3 space-y-3 ps-9 leading-8 text-gray-600">
                  {s.body.map((b, j) => <p key={j}>{b}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
