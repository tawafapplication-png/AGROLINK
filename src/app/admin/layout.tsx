import type { Metadata } from "next";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { admin: a } = await getMessages();
  return { title: { default: a.brand, template: `%s – ${a.brand}` }, robots: { index: false, follow: false } };
}

/** Every admin page (login included) renders inside the neutral, green-free admin theme. */
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="admin-theme min-h-screen bg-white">{children}</div>;
}
