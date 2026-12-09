import Link from "next/link";
import { Award } from "lucide-react";
import type { Certificate } from "../types";
import { getMessages } from "@/shared/i18n/server";


export async function CertificateCard({ cert, dark = false }: { cert: Certificate; dark?: boolean }) {
  const { site: { certs: c } } = await getMessages();
  return (
    <Link href={`/certificates#${cert.slug}`}
      className={dark ? "group block rounded-lg border border-white/10 bg-white/5 p-5 transition hover:bg-white/10" : "card group block p-5"}>
      {/* معاينة الشهادة — استبدلها بصورة الشهادة الفعلية */}
      <div className="grid aspect-[3/4] place-items-center rounded-sm bg-white p-6 text-center">
        <div>
          <Award className="mx-auto size-14 text-primary-700" />
          <p className="mt-3 text-xs font-bold tracking-widest text-gray-400">CERTIFICATE</p>
          <p className="mt-1 text-sm font-bold text-gray-800" dir="ltr">{cert.code}</p>
        </div>
      </div>
      <p className={dark ? "mt-5 text-[11px] font-bold tracking-wider text-secondary-400" : "mt-5 text-[11px] font-bold tracking-wider text-primary-600"} dir="ltr">{cert.code}</p>
      <h3 className={dark ? "mt-1 font-bold text-white" : "mt-1 font-bold"}>{cert.title}</h3>
      <dl className={dark ? "mt-4 grid grid-cols-2 gap-2 text-xs text-white/50" : "mt-4 grid grid-cols-2 gap-2 text-xs text-gray-500"}>
        <div><dt>{c.number}</dt><dd className={dark ? "mt-0.5 text-white/80" : "mt-0.5 text-gray-800"} dir="ltr">{cert.number}</dd></div>
        <div><dt>{c.validUntil}</dt><dd className={dark ? "mt-0.5 text-white/80" : "mt-0.5 text-gray-800"}>{cert.validUntil}</dd></div>
      </dl>
    </Link>
  );
}
