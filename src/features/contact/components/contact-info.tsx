import { Clock, FileDown, Mail, MapPin, Phone } from "lucide-react";
import type { Texts } from "@/features/site-content/server/queries";
import { cn } from "@/shared/lib/cn";
import type { SiteMessages } from "@/shared/i18n/messages/site.ar";
import { getMessages } from "@/shared/i18n/server";

const items = (t: Texts, c: SiteMessages["contact"]) => [
  { Icon: MapPin, label: c.address, value: t["contact.address"] },
  { Icon: Phone, label: c.phone, value: t["contact.phone"], href: `tel:${t["contact.phone"].replace(/\s/g, "")}`, ltr: true },
  { Icon: Mail, label: c.email, value: t["contact.email"], href: `mailto:${t["contact.email"]}` },
  { Icon: Clock, label: c.hours, value: t["contact.hours"] },
];

/** شريط معلومات داكن أسفل الهيرو */
export async function ContactStrip({ t }: { t: Texts }) {
  const { site: { contact: c } } = await getMessages();
  return (
    <section className="bg-primary-950">
      <div className="container-x grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {items(t, c).map((it) => <InfoItem key={it.label} {...it} dark />)}
      </div>
    </section>
  );
}

/** عمود المعلومات بجانب النموذج */
export async function ContactInfo({ t }: { t: Texts }) {
  const { site: { contact: c } } = await getMessages();
  return (
    <div className="rounded-lg bg-primary-950 p-8 text-white">
      <h2 className="text-xl font-bold">{c.infoTitle}</h2>
      <ul className="mt-8 space-y-7">
        {[...items(t, c), { Icon: FileDown, label: c.catalog, value: c.catalogDownload, href: t["site.catalogUrl"] }].map((it) => (
          <li key={it.label}><InfoItem {...it} /></li>
        ))}
      </ul>
    </div>
  );
}

function InfoItem({ Icon, label, value, href, ltr, dark }: {
  Icon: typeof Mail; label: string; value: string; href?: string; ltr?: boolean; dark?: boolean;
}) {
  return (
    <div className={cn("flex gap-4", dark && "bg-primary-950 px-6 py-7")}>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10"><Icon className="size-5 text-secondary-400" /></span>
      <div className="min-w-0">
        <p className="text-xs text-white/50">{label}</p>
        {href ? <a href={href} dir={ltr ? "ltr" : undefined} className="mt-1 block break-words text-sm text-white hover:text-secondary-400">{value}</a>
          : <p className="mt-1 text-sm leading-7 text-white/85">{value}</p>}
      </div>
    </div>
  );
}
