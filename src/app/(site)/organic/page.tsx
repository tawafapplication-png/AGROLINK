import type { Metadata } from "next";
import { OrganicPage } from "@/features/organic";
import { getMessages } from "@/shared/i18n/server";


export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).site.organic.meta };
}

export default function Page() {
  return <OrganicPage />;
}
