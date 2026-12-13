import { Clock, FileDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Texts } from "@/features/site-content/server/queries";
import { cn } from "@/shared/lib/cn";
import { phonesOf, telHref, whatsappHref } from "@/shared/lib/phone";
import type { SiteMessages } from "@/shared/i18n/messages/site.ar";
import { getMessages } from "@/shared/i18n/server";

type Link = { value: string; href?: string; ltr?: boolean; external?: boolean };
type Item = { Icon: typeof Mail; label: string; links: Link[] };

const items = (t: Texts, c: SiteMessages["contact"]): Item[] => [
  { Icon: MapPin, label: c.address, links: [{ value: t["contact.address"] }] },
  { Icon: Phone, label: c.phone, links: phonesOf(t).map((p) => ({ value: p, href: telHref(p), ltr: true })) },
  { Icon: Mail, label: c.email, links: [{ value: t["contact.email"], href: `mailto:${t["contact.email"]}` }] },
  { Icon: Clock, label: c.hours, links: [{ value: t["contact.hours"] }] },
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
  const wa = t["contact.whatsapp"]?.trim();
  const list: Item[] = [
    ...items(t, c),
    ...(wa ? [{ Icon: MessageCircle, label: c.whatsapp, links: [{ value: wa, href: whatsappHref(wa), ltr: true, external: true }] }] : []),
    { Icon: FileDown, label: c.catalog, links: [{ value: c.catalogDownload, href: t["site.catalogUrl"] }] },
  ];
  return (
    <div className="rounded-lg bg-primary-950 p-8 text-white">
      <h2 className="text-xl font-bold">{c.infoTitle}</h2>
      <ul className="mt-8 space-y-7">
        {list.map((it) => <li key={it.label}><InfoItem {...it} /></li>)}
      </ul>
    </div>
  );
}

/** Lets a long email address wrap after the "@" instead of mid-word. */
function wrapAtSign(value: string) {
  const at = value.indexOf("@");
  return at < 0 ? value : <>{value.slice(0, at + 1)}<wbr />{value.slice(at + 1)}</>;
}

function InfoItem({ Icon, label, links, dark }: Item & { dark?: boolean }) {
  return (
    <div className={cn("flex gap-4", dark && "bg-primary-950 px-6 py-7")}>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10"><Icon className="size-5 text-secondary-400" /></span>
      <div className="min-w-0">
        <p className="text-xs text-white/50">{label}</p>
        {links.map(({ value, href, ltr, external }) => href
          ? <a key={value} href={href} dir={ltr ? "ltr" : undefined} {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="mt-1 block break-words text-sm text-white hover:text-secondary-400">{wrapAtSign(value)}</a>
          : <p key={value} className="mt-1 text-sm leading-7 text-white/85">{value}</p>)}
      </div>
    </div>
  );
}
