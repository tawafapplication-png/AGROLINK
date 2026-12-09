import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";
import { LOCALE_COOKIE } from "./config";
import { messages, type Messages } from "./messages";

/** The visitor's language (cookie set by the switcher or by `?lang=`). Defaults to Arabic. */
export const getLocale = cache(async (): Promise<Locale> => {
  try {
    const v = (await cookies()).get(LOCALE_COOKIE)?.value;
    return isLocale(v) ? v : DEFAULT_LOCALE;
  } catch {
    // Outside a request (build-time helpers): use the default language.
    return DEFAULT_LOCALE;
  }
});

export const getMessages = cache(async (): Promise<Messages> => messages[await getLocale()]);
