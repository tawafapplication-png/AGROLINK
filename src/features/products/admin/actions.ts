"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/server/session";
import { autoSlug, prismaState, type FormState } from "@/features/admin/lib/form-state";
import { adminMessages, parseForm } from "@/features/admin/lib/validate";
import { translationsFromForm } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { zBool, zJson, zOptional, zOrder, zSlug, zText } from "@/features/admin/lib/schemas";
import { db } from "@/shared/db/prisma";
import { fmt } from "@/shared/i18n/config";
import { revalidateSite } from "@/shared/lib/revalidate";

const productSchema = z.object({
  name: zText(160),
  slug: zSlug,
  categoryId: z.coerce.number().int().positive(),
  summary: zText(1000),
  highlight: zOptional(200),
  specs: zJson(z.array(z.tuple([z.string(), z.string()]))),
  moq: zOptional(300),
  packaging: zOptional(500),
  image: zOptional(1000),
  organic: zBool,
  core: zBool,
  published: zBool,
  order: zOrder,
});

export async function saveProduct(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = await parseForm(productSchema, {
    ...Object.fromEntries(fd),
    organic: fd.get("organic"), core: fd.get("core"), published: fd.get("published"),
  });
  if (!parsed.ok) return parsed.state;
  const { specs, ...rest } = parsed.data;
  const data = { ...rest, slug: rest.slug || autoSlug("product"), specs: JSON.stringify(specs), i18n: translationsFromForm(fd, I18N_FIELDS.product) };
  try {
    if (id) await db.product.update({ where: { id }, data });
    else await db.product.create({ data });
  } catch (e) {
    return prismaState(e, (await adminMessages()).validation);
  }
  revalidateSite();
  redirect(`/admin/products?status=${id ? "saved" : "created"}`);
}

export async function deleteProduct(id: number | string) {
  await requireAdmin();
  await db.product.delete({ where: { id: Number(id) } });
  revalidateSite();
  revalidatePath("/admin/products");
  redirect("/admin/products?status=deleted");
}

export async function toggleProductPublished(id: number | string) {
  await requireAdmin();
  const p = await db.product.findUniqueOrThrow({ where: { id: Number(id) } });
  await db.product.update({ where: { id: p.id }, data: { published: !p.published } });
  revalidateSite();
}

const categorySchema = z.object({ name: zText(100), slug: zSlug, order: zOrder });

export async function saveCategory(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = await parseForm(categorySchema, Object.fromEntries(fd));
  if (!parsed.ok) return parsed.state;
  const data = { ...parsed.data, slug: parsed.data.slug || autoSlug("category"), i18n: translationsFromForm(fd, I18N_FIELDS.category) };
  try {
    if (id) await db.category.update({ where: { id }, data });
    else await db.category.create({ data });
  } catch (e) {
    return prismaState(e, (await adminMessages()).validation);
  }
  revalidateSite();
  redirect(`/admin/categories?status=${id ? "saved" : "created"}`);
}

export async function deleteCategory(id: number | string) {
  await requireAdmin();
  const count = await db.product.count({ where: { categoryId: Number(id) } });
  if (count) return { error: fmt((await adminMessages()).validation.categoryHasProducts, { n: count }) };
  await db.category.delete({ where: { id: Number(id) } });
  revalidateSite();
  revalidatePath("/admin/categories");
  redirect("/admin/categories?status=deleted");
}
