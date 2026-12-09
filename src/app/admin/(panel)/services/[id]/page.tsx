import { notFound } from "next/navigation";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteService } from "@/features/services/admin/actions";
import { ServiceForm } from "@/features/services/admin/service-form";
import { getServiceById } from "@/features/services/server/queries";
import { fmt } from "@/shared/i18n/config";
import { localize } from "@/shared/i18n/content";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const [service, locale, { admin: a }] = await Promise.all([getServiceById((await params).id), getLocale(), getMessages()]);
  return { title: service ? fmt(a.services.editTitle, { name: localize(service, locale, ["title"]).title }) : a.common.notFound };
}

export default async function EditService({ params }: { params: Promise<{ id: string }> }) {
  const [service, locale, { admin: a }] = await Promise.all([getServiceById((await params).id), getLocale(), getMessages()]);
  if (!service) notFound();
  return (
    <>
      <PageHeader title={localize(service, locale, ["title"]).title} back={{ href: "/admin/services", label: a.nav.services }}>
        <DeleteButton action={deleteService} id={service.id} label={a.services.deleteOne} />
      </PageHeader>
      <ServiceForm service={service} />
    </>
  );
}
