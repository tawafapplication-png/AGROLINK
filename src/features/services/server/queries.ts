import "server-only";
import { cache } from "react";
import { db } from "@/shared/db/prisma";
import { parseJson } from "@/shared/lib/json";
import { toId } from "@/shared/lib/id";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale } from "@/shared/i18n/server";
import type { Locale } from "@/shared/i18n/config";
import type { Service } from "../types";

type Row = Awaited<ReturnType<typeof db.service.findFirstOrThrow>>;
const toService = (r: Row, locale: Locale | null): Service => {
  const s = locale ? localize(r, locale, I18N_FIELDS.service) : r;
  return { ...s, details: parseJson<string[]>(s.details, []) };
};

export const getServices = cache(async () => {
  const [rows, locale] = await Promise.all([db.service.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] }), getLocale()]);
  return rows.map((r) => toService(r, locale));
});

/** Admin edit form: raw Arabic columns + the `i18n` JSON. */
export const getServiceById = cache(async (raw: number | string) => {
  const id = toId(raw);
  if (id === null) return null;
  const r = await db.service.findUnique({ where: { id } });
  return r ? toService(r, null) : null;
});
