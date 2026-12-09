import "server-only";
import { z, type ZodTypeAny } from "zod";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";
import type { FormState } from "./form-state";

/** Admin UI strings in the current language (for server actions). */
export const adminMessages = async () => (await getMessages()).admin;

/** Validates form data with error messages in the admin's language. */
export async function parseForm<T extends ZodTypeAny>(schema: T, data: unknown): Promise<{ ok: true; data: z.infer<T> } | { ok: false; state: FormState }> {
  const v = (await adminMessages()).validation;
  const errorMap: z.ZodErrorMap = (issue, ctx) => {
    if (issue.path[0] === "categoryId") return { message: v.chooseCategory };
    switch (issue.code) {
      case z.ZodIssueCode.too_small:
        return { message: issue.type === "string" ? v.required : v.invalid };
      case z.ZodIssueCode.too_big:
        return { message: issue.type === "string" ? fmt(v.tooLong, { max: Number(issue.maximum) }) : v.invalid };
      case z.ZodIssueCode.custom:
        return { message: issue.params?.kind === "slug" ? v.slug : v.invalid };
      default:
        return { message: ctx.defaultError };
    }
  };
  const r = schema.safeParse(data, { errorMap });
  if (r.success) return { ok: true, data: r.data };
  return { ok: false, state: { message: v.fix, errors: Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])) } };
}
