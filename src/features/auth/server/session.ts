import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession, verifySession } from "./jwt";

const digest = (v: string) => createHash("sha256").update(v).digest();

export function checkCredentials(email: string, password: string) {
  const E = process.env.ADMIN_EMAIL ?? "";
  const P = process.env.ADMIN_PASSWORD ?? "";
  if (!E || !P) return false;
  const okEmail = timingSafeEqual(digest(email.trim().toLowerCase()), digest(E.trim().toLowerCase()));
  const okPass = timingSafeEqual(digest(password), digest(P));
  return okEmail && okPass;
}

export async function createSession(email: string) {
  (await cookies()).set(SESSION_COOKIE, await signSession(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession() {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** يُستدعى في بداية كل Server Action خاص بالإدارة */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}
