// Adds EN/TR translations to an existing database (rows seeded before translations existed).
// Only fills rows whose `i18n` is still empty, so translations entered in the admin are never overwritten.
// Run: npm run db:i18n
import { createPrismaClient } from "../src/shared/db/client";
import { i18nFor } from "./translations";

const db = createPrismaClient();
const empty = (v: string) => !v || v === "{}";

async function main() {
  let n = 0;
  const set = async (ok: boolean, run: () => Promise<unknown>) => { if (ok) { await run(); n++; } };

  for (const r of await db.category.findMany()) {
    const v = i18nFor.category(r.slug);
    await set(empty(r.i18n) && v !== "{}", () => db.category.update({ where: { id: r.id }, data: { i18n: v } }));
  }
  for (const r of await db.product.findMany()) {
    const v = i18nFor.product(r.slug);
    await set(empty(r.i18n) && v !== "{}", () => db.product.update({ where: { id: r.id }, data: { i18n: v } }));
  }
  for (const r of await db.service.findMany()) {
    const v = i18nFor.service(r.slug);
    await set(empty(r.i18n) && v !== "{}", () => db.service.update({ where: { id: r.id }, data: { i18n: v } }));
  }
  for (const r of await db.certificate.findMany()) {
    const v = i18nFor.certificate(r.slug);
    await set(empty(r.i18n) && v !== "{}", () => db.certificate.update({ where: { id: r.id }, data: { i18n: v } }));
  }
  for (const r of await db.contentItem.findMany()) {
    const v = i18nFor.contentItem(r.group, r.title);
    await set(empty(r.i18n) && v !== "{}", () => db.contentItem.update({ where: { id: r.id }, data: { i18n: v } }));
  }
  for (const r of await db.legalDoc.findMany()) {
    const v = i18nFor.legalDoc(r.slug);
    await set(empty(r.i18n) && v !== "{}", () => db.legalDoc.update({ where: { slug: r.slug }, data: { i18n: v } }));
  }
  console.log(`Translations added to ${n} rows ✔`);
}

main().finally(() => db.$disconnect());
