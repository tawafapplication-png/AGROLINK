// Runs one-time content additions from prisma/data/*.ts (oldest first), once per database.
// Each applied patch is remembered as a SiteText row `__data_patch:<file>` (no extra table, so
// Prisma Migrate sees no drift). Runs on every Vercel build after the seed (prisma/turso-migrate.ts)
// and locally with `npm run db:patches`. Deleting something a patch added keeps it deleted.
import { readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { PrismaClient } from "@prisma/client";
import { createPrismaClient } from "../src/shared/db/client";

export type DataPatch = (db: PrismaClient) => Promise<void>;

const db = createPrismaClient();

async function main() {
  const dir = path.join(__dirname, "data");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".ts")).sort();
  let applied = 0;
  for (const file of files) {
    const key = `__data_patch:${file.replace(/\.ts$/, "")}`;
    if (await db.siteText.findUnique({ where: { key } })) continue;
    const mod = await import(pathToFileURL(path.join(dir, file)).href);
    const run: DataPatch = mod.default?.default ?? mod.default;
    await run(db);
    await db.siteText.create({ data: { key, value: new Date().toISOString() } });
    console.log(`Data patch applied: ${file}`);
    applied++;
  }
  if (!applied) console.log("Data patches: nothing to apply.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
