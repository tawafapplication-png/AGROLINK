import type { Texts } from "@/features/site-content/server/queries";
import { getMessages } from "@/shared/i18n/server";
import { phonesOf } from "@/shared/lib/phone";


export async function CompanyInfo({ t }: { t: Texts }) {
  const { site: { about: { info } } } = await getMessages();
  const rows: [string, string, boolean?][] = [
    [info.legalName, t["site.legalName"]],
    [info.founded, t["site.foundedAt"]],
    [info.address, t["contact.address"]],
    [info.scope, t["site.activityScope"]],
    [info.phone, phonesOf(t).join("  ·  "), true],
    [info.email, t["contact.email"]],
  ];
  return (
    <dl className="card divide-y divide-gray-100">
      {rows.map(([k, v, ltr]) => (
        <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
          <dt className="text-sm font-medium text-gray-500">{k}</dt>
          <dd className="text-sm text-gray-900">{ltr ? <span dir="ltr">{v}</span> : v}</dd>
        </div>
      ))}
    </dl>
  );
}
