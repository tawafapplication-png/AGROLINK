"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/features/auth/server/session";
import { db } from "@/shared/db/prisma";

export async function deleteMessage(id: number | string) {
  await requireAdmin();
  await db.contactMessage.delete({ where: { id: Number(id) } });
  revalidatePath("/admin", "layout");
  redirect("/admin/messages?status=deleted");
}

