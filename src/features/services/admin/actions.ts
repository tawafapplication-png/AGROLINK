"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/server/session";
import { autoSlug, prismaState, type FormState } from "@/features/admin/lib/form-state";
import { adminMessages, parseForm } from "@/features/admin/lib/validate";
import { translationsFromForm } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { zJson, zOptional, zOrder, zSlug, zText } from "@/features/admin/lib/schemas";
import { db } from "@/shared/db/prisma";
import { revalidateSite } from "@/shared/lib/revalidate";

const schema = z.object({
  title: zText(160),
  slug: zSlug,
  summary: zText(1000),
  longText: zOptional(5000),
  details: zJson(z.array(z.string())),
  icon: zOptional(40),
  image: zOptional(1000),
  order: zOrder,
});

export async function saveService(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = await parseForm(schema, Object.fromEntries(fd));
  if (!parsed.ok) return parsed.state;
  const data = { ...parsed.data, slug: parsed.data.slug || autoSlug("service"), details: JSON.stringify(parsed.data.details), i18n: translationsFromForm(fd, I18N_FIELDS.service) };
  try {
    if (id) await db.service.update({ where: { id }, data });
    else await db.service.create({ data });
  } catch (e) {
    return prismaState(e, (await adminMessages()).validation);
  }
  revalidateSite();
  redirect(`/admin/services?status=${id ? "saved" : "created"}`);
}

export async function deleteService(id: number | string) {
  await requireAdmin();
  await db.service.delete({ where: { id: Number(id) } });
  revalidateSite();
  revalidatePath("/admin/services");
  redirect("/admin/services?status=deleted");
}
