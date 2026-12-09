import { Award, FileDown, ExternalLink } from "lucide-react";
import type { Certificate } from "../types";
import { getMessages } from "@/shared/i18n/server";


/** بطاقة شهادة موسعة لصفحة الشهادات */
export async function CertificateDetail({ cert }: { cert: Certificate }) {
  const { site: { certs: c } } = await getMessages();
  return (
    <article id={cert.slug} className="card grid scroll-mt-28 gap-8 p-8 md:grid-cols-[220px_1fr]">
      <div className="grid aspect-[3/4] place-items-center rounded-sm border border-gray-100 bg-gray-50 p-6 text-center">
        <div>
          <Award className="mx-auto size-14 text-primary-700" />
          <p className="mt-3 text-xs font-bold tracking-widest text-gray-400">CERTIFICATE</p>
          <p className="mt-1 text-sm font-bold" dir="ltr">{cert.code}</p>
        </div>
      </div>
      <div>
        <p className="text-xs font-bold tracking-wider text-primary-600" dir="ltr">{cert.code}</p>
        <h3 className="mt-2 text-xl font-bold">{cert.title}</h3>
        <p className="mt-4 leading-8 text-gray-600">{cert.description}</p>
        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div><dt className="text-xs text-gray-400">{c.number}</dt><dd className="mt-1 font-medium"><span dir="ltr">{cert.number}</span></dd></div>
          <div><dt className="text-xs text-gray-400">{c.validUntil}</dt><dd className="mt-1 font-medium">{cert.validUntil}</dd></div>
          <div><dt className="text-xs text-gray-400">{c.scope}</dt><dd className="mt-1 font-medium">{cert.scope}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={cert.pdfUrl || "#"} className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
            <FileDown className="size-4" /> {c.download}
          </a>
          <a href="#" className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:border-primary-700 hover:text-primary-700">
            <ExternalLink className="size-4" /> {c.verify}
          </a>
        </div>
      </div>
    </article>
  );
}
