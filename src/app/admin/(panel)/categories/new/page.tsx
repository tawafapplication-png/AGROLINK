import { PageHeader } from "@/features/admin";
import { CategoryForm } from "@/features/products/admin/category-form";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.categories.new };
}

export default async function NewCategory() {
  const { admin: a } = await getMessages();
  return (<><PageHeader title={a.categories.new} back={{ href: "/admin/categories", label: a.nav.categories }} /><CategoryForm /></>);
}
