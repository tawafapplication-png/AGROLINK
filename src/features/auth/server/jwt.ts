// متوافق مع Edge (يُستخدم في middleware)
import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

/**
 * Signing key for admin sessions. SESSION_SECRET is used when set (32+ chars).
 * Otherwise the key is derived from server-only secrets that are already configured
 * (the Turso token and the admin password), so a deploy needs no extra secret; changing
 * the admin password then also signs everyone out.
 */
let cached: Promise<Uint8Array> | null = null;
function key() {
  return (cached ??= (async () => {
    const secret = process.env.SESSION_SECRET;
    if (secret && secret.length >= 32) return new TextEncoder().encode(secret);
    const base = process.env.TURSO_AUTH_TOKEN ?? "";
    const password = process.env.ADMIN_PASSWORD ?? "";
    if (base.length < 32 || !password) throw new Error("Set SESSION_SECRET (32+ chars), or TURSO_AUTH_TOKEN and ADMIN_PASSWORD");
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`admin-session|${base}|${password}`));
    return new Uint8Array(digest);
  })());
}

export async function signSession(email: string) {
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(await key());
}

export async function verifySession(token?: string) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, await key(), { algorithms: ["HS256"] });
    return payload.role === "admin" ? { email: String(payload.email) } : null;
  } catch {
    return null;
  }
}
