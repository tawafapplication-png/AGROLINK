import "server-only";
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { db } from "@/shared/db/prisma";
import { parseJson } from "@/shared/lib/json";
import { toId } from "@/shared/lib/id";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale } from "@/shared/i18n/server";
import type { Locale } from "@/shared/i18n/config";
import type { Category, CategoryWithCount, Product } from "../types";

const include = { category: { select: { id: true, slug: true, name: true, i18n: true } } } as const;
type Row = Prisma.ProductGetPayload<{ include: typeof include }>;

/** Row → Product in `locale` (EN/TR fall back to Arabic per field). `null` keeps the raw Arabic row. */
const toProduct = (r: Row, locale: Locale | null): Product => {
  const p = locale ? localize(r, locale, I18N_FIELDS.product) : r;
  const category = locale ? localize(r.category, locale, I18N_FIELDS.category) : r.category;
  return { ...p, category, specs: parseJson<[string, string][]>(p.specs, []) };
};
const ORDER = [{ order: "asc" as const }, { id: "asc" as const }];

export const getCategories = cache(async (): Promise<Category[]> => {
  const locale = await getLocale();
  return (await db.category.findMany({ orderBy: ORDER })).map((c) => localize(c, locale, I18N_FIELDS.category));
});

export const getCategoriesWithCounts = cache(async (): Promise<CategoryWithCount[]> => {
  const locale = await getLocale();
  const cats = await db.category.findMany({
    orderBy: ORDER,
    include: { products: { where: { published: true }, orderBy: ORDER, select: { image: true } } },
  });
  return cats.map(({ products, ...c }) => ({ ...localize(c, locale, I18N_FIELDS.category), count: products.length, cover: products[0]?.image ?? "" }));
});

export const getProducts = cache(async (filter?: string, opts: { includeHidden?: boolean } = {}): Promise<Product[]> => {
  const where: Prisma.ProductWhereInput = opts.includeHidden ? {} : { published: true };
  if (filter === "organic") where.organic = true;
  else if (filter) where.category = { slug: filter };
  const [rows, locale] = await Promise.all([db.product.findMany({ where, include, orderBy: ORDER }), getLocale()]);
  return rows.map((r) => toProduct(r, locale));
});

export const getCoreProducts = cache(async () => {
  const locale = await getLocale();
  return (await db.product.findMany({ where: { core: true, published: true }, include, orderBy: ORDER })).map((r) => toProduct(r, locale));
});

export const getProductBySlug = cache(async (slug: string) => {
  const r = await db.product.findUnique({ where: { slug }, include });
  return r && r.published ? toProduct(r, await getLocale()) : null;
});

/** Admin edit form: raw Arabic columns + the `i18n` JSON. */
export const getProductById = cache(async (raw: number | string) => {
  const id = toId(raw);
  if (id === null) return null;
  const r = await db.product.findUnique({ where: { id }, include });
  return r ? toProduct(r, null) : null;
});

export const getRelatedProducts = async (p: Product, take = 4) => {
  const locale = await getLocale();
  return (await db.product.findMany({
    where: { published: true, categoryId: p.category.id, NOT: { id: p.id } }, include, orderBy: ORDER, take,
  })).map((r) => toProduct(r, locale));
};

export const getProductStats = cache(async () => {
  const [total, organic] = await Promise.all([
    db.product.count({ where: { published: true } }),
    db.product.count({ where: { published: true, organic: true } }),
  ]);
  return { total, organic };
});

/** Admin edit form: raw Arabic columns + the `i18n` JSON. */
export const getCategoryById = cache(async (raw: number | string) => {
  const id = toId(raw);
  return id === null ? null : db.category.findUnique({ where: { id } });
});
