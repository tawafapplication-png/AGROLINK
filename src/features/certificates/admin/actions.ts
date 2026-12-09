"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/server/session";
import { autoSlug, prismaState, type FormState } from "@/features/admin/lib/form-state";
import { adminMessages, parseForm } from "@/features/admin/lib/validate";
import { translationsFromForm } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { zOptional, zOrder, zSlug, zText } from "@/features/admin/lib/schemas";
import { db } from "@/shared/db/prisma";
import { revalidateSite } from "@/shared/lib/revalidate";

const schema = z.object({
  code: zText(120),
  slug: zSlug,
  title: zText(200),
  number: zOptional(120),
  validUntil: zOptional(40),
  scope: zOptional(1000),
  description: zOptional(3000),
  pdfUrl: zOptional(1000),
  image: zOptional(1000),
  order: zOrder,
});

export async function saveCertificate(id: number | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = await parseForm(schema, Object.fromEntries(fd));
  if (!parsed.ok) return parsed.state;
  const data = { ...parsed.data, slug: parsed.data.slug || autoSlug("cert"), i18n: translationsFromForm(fd, I18N_FIELDS.certificate) };
  try {
    if (id) await db.certificate.update({ where: { id }, data });
    else await db.certificate.create({ data });
  } catch (e) {
    return prismaState(e, (await adminMessages()).validation);
  }
  revalidateSite();
  redirect(`/admin/certificates?status=${id ? "saved" : "created"}`);
}

export async function deleteCertificate(id: number | string) {
  await requireAdmin();
  await db.certificate.delete({ where: { id: Number(id) } });
  revalidateSite();
  revalidatePath("/admin/certificates");
  redirect("/admin/certificates?status=deleted");
}
