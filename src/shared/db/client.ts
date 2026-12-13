// Shared by the app (src/shared/db/prisma.ts) and the scripts in prisma/ — so no "server-only" here.
import { PrismaLibSQL } from "@prisma/adapter-libsql";
import { PrismaClient } from "@prisma/client";

/**
 * - Production (Vercel): Turso — the same SQLite, hosted. Set TURSO_DATABASE_URL + TURSO_AUTH_TOKEN.
 * - Local development: the SQLite file in DATABASE_URL (prisma/dev.db), unchanged.
 */
export function createPrismaClient() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) return new PrismaClient();
  // The schema's datasource still names DATABASE_URL; with an adapter it is never used to connect.
  process.env.DATABASE_URL ||= "file:./dev.db";
  return new PrismaClient({ adapter: new PrismaLibSQL({ url, authToken: process.env.TURSO_AUTH_TOKEN }) });
}
