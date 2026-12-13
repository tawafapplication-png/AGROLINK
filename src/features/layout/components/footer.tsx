import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { phonesOf, telHref, whatsappHref } from "@/shared/lib/phone";
import { getCertificates } from "@/features/certificates/server/queries";
import { getCategories } from "@/features/products/server/queries";
import { getTexts } from "@/features/site-content/server/queries";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";
import { footerQuickLinks } from "../data/navigation";
import { Logo } from "./logo";

export async function Footer() {
  const [t, categories, certificates, m] = await Promise.all([getTexts(), getCategories(), getCertificates(), getMessages()]);
  const f = m.site.footer;
  const year = new Date().getFullYear();
  const socials = [
    { href: t["social.facebook"], Icon: Facebook, label: "Facebook" },
    { href: t["social.instagram"], Icon: Instagram, label: "Instagram" },
    { href: t["social.linkedin"], Icon: Linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);

  return (
    <footer className="bg-gradient-to-b from-gray-950 to-primary-950 text-white">
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-secondary-400">{t["site.tagline"]}</span>
          <div className="flex flex-wrap gap-4" dir="ltr">
            {certificates.map((c) => (
              <span key={c.id} className="flex items-center gap-1.5"><ShieldCheck className="size-3.5" />{c.code}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light label={m.site.common.logoHome} name={t["site.name"]} nameLatin={t["site.nameLatin"]} />
          <p className="mt-6 text-sm leading-7 text-white/60">{t["site.description"]}</p>
          <p className="mt-6 mb-3 text-xs font-semibold text-white/40">{f.follow}</p>
          <div className="flex gap-2">
            {socials.map(({ href, Icon, label }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                className="pressable grid size-10 place-items-center rounded-xl bg-white/[0.06] ring-1 ring-white/10 hover:-translate-y-0.5 hover:bg-primary-700 hover:ring-primary-600">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title={f.quickLinks}>
          {footerQuickLinks(m.site.nav).map((l) => <FooterLink key={l.href} {...l} />)}
        </FooterCol>

        <FooterCol title={f.categories}>
          {categories.map((c) => <FooterLink key={c.id} label={c.name} href={`/products?category=${c.slug}`} />)}
          <FooterLink label={m.site.nav.organic} href="/organic" />
          <FooterLink label={m.site.nav.allProducts} href="/products" />
        </FooterCol>

        <FooterCol title={f.contact}>
          <li className="flex gap-2 text-sm leading-7 text-white/60"><MapPin className="mt-1.5 size-4 shrink-0" />{t["contact.address"]}</li>
          {phonesOf(t).map((p) => (
            <li key={p}><a href={telHref(p)} className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"><Phone className="size-4" /><span dir="ltr">{p}</span></a></li>
          ))}
          {t["contact.whatsapp"]?.trim() && (
            <li><a href={whatsappHref(t["contact.whatsapp"])} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"><MessageCircle className="size-4" /><span>{m.site.contact.whatsapp}</span></a></li>
          )}
          <li><a href={`mailto:${t["contact.email"]}`} className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"><Mail className="size-4" />{t["contact.email"]}</a></li>
        </FooterCol>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <p>{fmt(f.rights, { year, name: t["site.name"] })}</p>
          <div className="flex gap-3">
            <Link href="/privacy" className="transition-colors hover:text-white">{f.privacy}</Link>·
            <Link href="/terms" className="transition-colors hover:text-white">{f.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold text-white">{title}</h3>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return <li><Link href={href} className="inline-block text-sm text-white/60 transition-[color,transform] duration-200 rtl:hover:-translate-x-0.5 ltr:hover:translate-x-0.5 hover:text-white">{label}</Link></li>;
}
