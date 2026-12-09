import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/features/legal";
import { getLegalDoc } from "@/features/legal/server/queries";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getLegalDoc("privacy"))?.title };
}

export default async function Page() {
  const doc = await getLegalDoc("privacy");
  if (!doc) notFound();
  return <LegalPage doc={doc} />;
}
