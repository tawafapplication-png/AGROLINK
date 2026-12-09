"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getMessages } from "@/shared/i18n/server";
import { checkCredentials, createSession, destroySession } from "../server/session";

export type LoginState = { error?: string };

// حد بسيط لمحاولات الدخول لكل IP (في الذاكرة)
const attempts = new Map<string, { count: number; until: number }>();
const MAX = 5;
const WINDOW = 10 * 60 * 1000;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const rec = attempts.get(ip);
  const t = (await getMessages()).admin.login;
  if (rec && rec.until > now && rec.count >= MAX) return { error: t.tooMany };

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!checkCredentials(email, password)) {
    const next = rec && rec.until > now ? rec.count + 1 : 1;
    attempts.set(ip, { count: next, until: now + WINDOW });
    return { error: t.invalid };
  }
  attempts.delete(ip);
  await createSession(email);

  const from = String(formData.get("from") ?? "");
  redirect(from.startsWith("/admin") && !from.startsWith("//") ? from : "/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
