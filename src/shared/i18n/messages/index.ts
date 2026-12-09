import type { Locale } from "../config";
import { siteAr, type SiteMessages } from "./site.ar";
import { siteEn } from "./site.en";
import { siteTr } from "./site.tr";
import { adminAr, type AdminMessages } from "./admin.ar";
import { adminEn } from "./admin.en";
import { adminTr } from "./admin.tr";

export type Messages = { site: SiteMessages; admin: AdminMessages };

export const messages: Record<Locale, Messages> = {
  ar: { site: siteAr, admin: adminAr },
  en: { site: siteEn, admin: adminEn },
  tr: { site: siteTr, admin: adminTr },
};
