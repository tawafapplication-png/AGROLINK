import { z } from "zod";
import { SLUG_RE } from "./form-state";

// No hard-coded messages here: they come from the admin language via the error map in ./validate.
export const zSlug = z.string().trim().toLowerCase()
  .refine((v) => v === "" || SLUG_RE.test(v), { params: { kind: "slug" } });
export const zText = (max = 300) => z.string().trim().min(1).max(max);
export const zOptional = (max = 5000) => z.string().trim().max(max).default("");
export const zOrder = z.coerce.number().int().min(0).max(100000).default(0);
export const zBool = z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean());
export const zJson = <T extends z.ZodTypeAny>(schema: T) =>
  z.string().default("[]").transform((s, ctx) => {
    try {
      const r = schema.safeParse(JSON.parse(s));
      if (r.success) return r.data as z.infer<T>;
    } catch {}
    ctx.addIssue({ code: z.ZodIssueCode.custom });
    return z.NEVER;
  });
export const zId = z.coerce.number().int().positive();
