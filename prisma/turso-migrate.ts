// Prepares the Turso database before every Vercel build (`npm run build` runs it first):
// 1. applies prisma/migrations/*/migration.sql (Prisma Migrate can't connect to Turso) — applied ones are skipped;
// 2. fills the initial content, only when the database is empty (prisma/seed.ts checks);
// 3. adds later content once per database (prisma/data-patches.ts → prisma/data/*.ts).
// Local development keeps using `npm run db:migrate` / `npm run db:setup` on the SQLite file.
import { execSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@libsql/client";

async function main() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) {
    if (process.env.VERCEL) throw new Error("TURSO_DATABASE_URL is not set. Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in Vercel → Settings → Environment Variables.");
    console.log("TURSO_DATABASE_URL not set — skipping (local SQLite uses `npm run db:migrate`).");
    return;
  }
  const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  await db.execute("CREATE TABLE IF NOT EXISTS _app_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)");
  const done = new Set((await db.execute("SELECT name FROM _app_migrations")).rows.map((r) => String(r.name)));

  const dir = path.join(__dirname, "migrations");
  const names = (await readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  let applied = 0;
  for (const name of names) {
    if (done.has(name)) continue;
    const sql = await readFile(path.join(dir, name, "migration.sql"), "utf8");
    await db.executeMultiple(sql);
    await db.execute({ sql: "INSERT INTO _app_migrations (name, applied_at) VALUES (?, ?)", args: [name, new Date().toISOString()] });
    console.log(`Applied ${name}`);
    applied++;
  }
  console.log(applied ? `Turso: ${applied} migration(s) applied.` : "Turso: database is up to date.");
  db.close();

  const cwd = path.join(__dirname, "..");
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit", cwd });
  execSync("npx tsx prisma/data-patches.ts", { stdio: "inherit", cwd });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
