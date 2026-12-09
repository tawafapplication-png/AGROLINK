import { PageHeader } from "@/features/admin";
import { ServiceForm } from "@/features/services/admin/service-form";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.services.new };
}

export default async function NewService() {
  const { admin: a } = await getMessages();
  return (<><PageHeader title={a.services.new} back={{ href: "/admin/services", label: a.nav.services }} /><ServiceForm /></>);
}
