// Client-safe admin navigation data, shared by the header search and the shortcut pills.
import type { AdminMessages } from "@/shared/i18n/messages/admin.ar";

export type AdminIcon =
  | "dashboard" | "product" | "category" | "service" | "certificate" | "content" | "text"
  | "legal" | "message" | "settings" | "plus" | "external";

export type SearchGroup = keyof AdminMessages["search"]["groups"];

export type SearchItem = {
  id: string;
  group: SearchGroup;
  label: string;
  href: string;
  icon: AdminIcon;
  hint?: string;
  /** Extra text matched by the search but not shown (slug, category, …). */
  keywords?: string;
  external?: boolean;
};

type NavKey = keyof AdminMessages["nav"];
export type Shortcut = { href: string; label: NavKey; icon: AdminIcon; exact?: boolean; badge?: "unread" };

/** Pills shown under the header, in this order. `label` is a key of the admin `nav` messages. */
export const ADMIN_SHORTCUTS: Shortcut[] = [
  { href: "/admin", label: "dashboard", icon: "dashboard", exact: true },
  { href: "/admin/products", label: "products", icon: "product" },
  { href: "/admin/categories", label: "categories", icon: "category" },
  { href: "/admin/services", label: "services", icon: "service" },
  { href: "/admin/certificates", label: "certificates", icon: "certificate" },
  { href: "/admin/messages", label: "messages", icon: "message", badge: "unread" },
  { href: "/admin/texts/general", label: "settings", icon: "settings", exact: true },
];

const EXTRA_PAGES: Shortcut[] = [
  { href: "/admin/content", label: "content", icon: "content" },
  { href: "/admin/texts", label: "texts", icon: "text" },
  { href: "/admin/legal", label: "legal", icon: "legal" },
];

/** Every admin section page (used for idle prefetching). */
export const ADMIN_PAGE_HREFS = [...ADMIN_SHORTCUTS, ...EXTRA_PAGES].map((s) => s.href);

export function adminPages(m: AdminMessages): SearchItem[] {
  return [...ADMIN_SHORTCUTS, ...EXTRA_PAGES].map((s) => ({ id: `page:${s.href}`, group: "pages", label: m.nav[s.label], href: s.href, icon: s.icon }));
}

/** Keywords include every language so the search works whatever the interface language is. */
export function quickActions(m: AdminMessages): SearchItem[] {
  return [
    { id: "act:new-product", group: "actions", label: m.search.newProduct, href: "/admin/products/new", icon: "plus", keywords: "منتج جديد اضافة new product yeni ürün ekle" },
    { id: "act:new-category", group: "actions", label: m.search.newCategory, href: "/admin/categories/new", icon: "plus", keywords: "فئة جديدة اضافة new category yeni kategori ekle" },
    { id: "act:new-service", group: "actions", label: m.search.newService, href: "/admin/services/new", icon: "plus", keywords: "خدمة جديدة اضافة new service yeni hizmet ekle" },
    { id: "act:new-certificate", group: "actions", label: m.search.newCertificate, href: "/admin/certificates/new", icon: "plus", keywords: "شهادة جديدة اضافة new certificate yeni sertifika ekle" },
    { id: "act:site", group: "actions", label: m.header.viewSite, href: "/", icon: "external", external: true, keywords: "الموقع معاينة preview site website siteyi görüntüle" },
  ];
}

/** True when `href` is the current section (dashboard and settings only match exactly). */
export function isActivePath(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  if (pathname === href) return true;
  if (!pathname.startsWith(href + "/")) return false;
  // "/admin/texts/general" belongs to the settings shortcut, not to "page texts".
  return !(href === "/admin/texts" && pathname === "/admin/texts/general");
}
