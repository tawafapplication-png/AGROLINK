import "server-only";
import { cache } from "react";
import { CONTENT_GROUPS, TEXT_SECTIONS } from "@/features/site-content/registry";
import { db } from "@/shared/db/prisma";
import { localize, parseTranslations } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale, getMessages } from "@/shared/i18n/server";
import type { SearchItem } from "../lib/links";

/** Every translation of a row's field, so the search finds it in any language. */
const allNames = (raw: string, field: string) =>
  Object.values(parseTranslations(raw)).map((t) => t?.[field] ?? "").join(" ");

/** Everything the header search can jump to. Small enough to ship to the client in one go. */
export const getAdminSearchIndex = cache(async (): Promise<SearchItem[]> => {
  const [locale, { admin: a }, products, categories, services, certificates, legal] = await Promise.all([
    getLocale(),
    getMessages(),
    db.product.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }], select: { id: true, name: true, slug: true, published: true, i18n: true, category: { select: { name: true, i18n: true } } } }),
    db.category.findMany({ orderBy: { order: "asc" }, select: { id: true, name: true, slug: true, i18n: true } }),
    db.service.findMany({ orderBy: { order: "asc" }, select: { id: true, title: true, slug: true, i18n: true } }),
    db.certificate.findMany({ orderBy: { order: "asc" }, select: { id: true, code: true, title: true, slug: true, i18n: true } }),
    db.legalDoc.findMany({ select: { slug: true, title: true, i18n: true } }),
  ]);
  const s = a.search;

  return [
    ...products.map((raw): SearchItem => {
      const p = localize(raw, locale, I18N_FIELDS.product);
      const cat = localize(raw.category, locale, I18N_FIELDS.category).name;
      return {
        id: `product:${p.id}`, group: "products", label: p.name, href: `/admin/products/${p.id}`, icon: "product",
        hint: p.published ? cat : `${cat} · ${s.hidden}`, keywords: `${p.slug} ${raw.name} ${allNames(raw.i18n, "name")} ${cat}`,
      };
    }),
    ...categories.map((raw): SearchItem => {
      const c = localize(raw, locale, I18N_FIELDS.category);
      return { id: `category:${c.id}`, group: "categories", label: c.name, href: `/admin/categories/${c.id}`, icon: "category", keywords: `${c.slug} ${raw.name} ${allNames(raw.i18n, "name")}` };
    }),
    ...services.map((raw): SearchItem => {
      const v = localize(raw, locale, I18N_FIELDS.service);
      return { id: `service:${v.id}`, group: "services", label: v.title, href: `/admin/services/${v.id}`, icon: "service", keywords: `${v.slug} ${raw.title} ${allNames(raw.i18n, "title")}` };
    }),
    ...certificates.map((raw): SearchItem => {
      const c = localize(raw, locale, I18N_FIELDS.certificate);
      return { id: `cert:${c.id}`, group: "certificates", label: c.code, hint: c.title, href: `/admin/certificates/${c.id}`, icon: "certificate", keywords: `${c.slug} ${raw.title}` };
    }),
    ...CONTENT_GROUPS.map((g): SearchItem => ({ id: `content:${g.slug}`, group: "sections", label: g.title[locale], hint: s.hintList, href: `/admin/content/${g.slug}`, icon: "content", keywords: `${g.slug} ${Object.values(g.title).join(" ")}` })),
    ...TEXT_SECTIONS.map((t): SearchItem => ({ id: `text:${t.slug}`, group: "sections", label: t.title[locale], hint: s.hintTexts, href: `/admin/texts/${t.slug}`, icon: "text", keywords: `${t.slug} ${Object.values(t.title).join(" ")}` })),
    ...legal.map((raw): SearchItem => {
      const l = localize(raw, locale, ["title"] as const);
      return { id: `legal:${l.slug}`, group: "sections", label: l.title, hint: s.hintLegal, href: `/admin/legal/${l.slug}`, icon: "legal", keywords: `${l.slug} ${raw.title}` };
    }),
  ];
});
