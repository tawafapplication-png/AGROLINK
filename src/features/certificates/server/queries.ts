import "server-only";
import { cache } from "react";
import { db } from "@/shared/db/prisma";
import { toId } from "@/shared/lib/id";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale } from "@/shared/i18n/server";

export const getCertificates = cache(async () => {
  const [rows, locale] = await Promise.all([db.certificate.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] }), getLocale()]);
  return rows.map((r) => localize(r, locale, I18N_FIELDS.certificate));
});

/** Admin edit form: raw Arabic columns + the `i18n` JSON. */
export const getCertificateById = cache(async (raw: number | string) => {
  const id = toId(raw);
  return id === null ? null : db.certificate.findUnique({ where: { id } });
});
