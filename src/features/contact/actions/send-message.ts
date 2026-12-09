"use server";

import { z } from "zod";
import { db } from "@/shared/db/prisma";
import { getTexts } from "@/features/site-content/server/queries";
import { getMessages } from "@/shared/i18n/server";
import type { SiteMessages } from "@/shared/i18n/messages/site.ar";

export type ContactState = { status: "idle" | "success" | "error"; message?: string; errors?: Record<string, string> };

const schemaFor = (e: SiteMessages["contact"]["errors"]) => z.object({
  name: z.string().trim().min(2, e.name).max(120),
  company: z.string().trim().max(160).default(""),
  email: z.string().trim().email(e.email).max(200),
  phone: z.string().trim().max(40).default(""),
  product: z.string().trim().max(120).default(""),
  message: z.string().trim().min(10, e.message).max(5000),
  website: z.string().max(0).optional(), // honeypot
});

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const { site: { contact: { errors: e } } } = await getMessages();
  const parsed = schemaFor(e).safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return { status: "error", errors, message: e.fix };
  }
  const { website: _hp, ...data } = parsed.data;
  await db.contactMessage.create({ data });

  const t = await getTexts();
  return { status: "success", message: t["contact.success"] };
}
