import type { SiteMessages } from "@/shared/i18n/messages/site.ar";

export type NavLink = { label: string; href: string };
export type NavGroup = NavLink & { children?: NavLink[]; footer?: NavLink };

export function buildNav(n: SiteMessages["nav"], categories: { slug: string; name: string }[], services: { slug: string; title: string }[]): NavGroup[] {
  return [
    { label: n.home, href: "/" },
    {
      label: n.about, href: "/about",
      children: [
        { label: n.aboutCompany, href: "/about" },
        { label: n.missionVision, href: "/about#mission" },
        { label: n.history, href: "/about#history" },
        { label: n.qualityPolicy, href: "/certificates#quality" },
        { label: n.certificates, href: "/certificates" },
      ],
    },
    {
      label: n.products, href: "/products",
      children: [
        ...categories.map((c) => ({ label: c.name, href: `/products?category=${c.slug}` })),
        { label: n.organic, href: "/organic" },
      ],
      footer: { label: n.allProducts, href: "/products" },
    },
    {
      label: n.services, href: "/services",
      children: services.map((s) => ({ label: s.title, href: `/services#${s.slug}` })),
      footer: { label: n.allServices, href: "/services" },
    },
    { label: n.contact, href: "/contact" },
  ];
}

export function footerQuickLinks(n: SiteMessages["nav"]): NavLink[] {
  return [
    { label: n.home, href: "/" },
    { label: n.aboutCompany, href: "/about" },
    { label: n.products, href: "/products" },
    { label: n.organic, href: "/organic" },
    { label: n.certificates, href: "/certificates" },
    { label: n.services, href: "/services" },
    { label: n.contact, href: "/contact" },
  ];
}
