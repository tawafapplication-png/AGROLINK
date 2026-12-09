import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/features/auth/server/jwt";
import { isLocale, LOCALE_COOKIE, LOCALE_PARAM } from "@/shared/i18n/config";

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // `?lang=en` (shareable links): store the language and continue on the clean URL.
  const lang = searchParams.get(LOCALE_PARAM);
  if (lang !== null) {
    const url = req.nextUrl.clone();
    url.searchParams.delete(LOCALE_PARAM);
    const res = NextResponse.redirect(url);
    if (isLocale(lang)) res.cookies.set(LOCALE_COOKIE, lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  if (!pathname.startsWith("/admin") || pathname === "/admin/login") return NextResponse.next();

  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    const url = new URL("/admin/login", req.url);
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

// Every page route (not Next internals, API routes or files with an extension).
export const config = { matcher: ["/((?!_next/|api/|.*\\.\\w+$).*)"] };
