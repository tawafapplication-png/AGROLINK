import { DataTable, DeleteButton, Flash, PageHeader, Thumb } from "@/features/admin";
import type { Service } from "@/features/services";
import { deleteService } from "@/features/services/admin/actions";
import { getServices } from "@/features/services/server/queries";
import { DynamicIcon } from "@/shared/components/dynamic-icon";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.services };
}

export default async function AdminServices({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, rows, { admin: a }] = await Promise.all([searchParams, getServices(), getMessages()]);
  const t = a.services;
  return (
    <>
      <PageHeader title={a.nav.services} description={t.description} newHref="/admin/services/new" newLabel={t.new} />
      <Flash status={status} />
      <DataTable<Service>
        rows={rows}
        editHref={(s) => `/admin/services/${s.id}`}
        actions={(s) => <DeleteButton action={deleteService} id={s.id} />}
        columns={[
          { header: "", cell: (s) => <Thumb src={s.image} />, className: "w-16" },
          { header: t.colService, cell: (s) => <span className="flex items-center gap-2 font-semibold"><DynamicIcon name={s.icon} className="size-4 text-primary-700" />{s.title}</span> },
          { header: t.colDescription, cell: (s) => <span className="line-clamp-2 text-gray-500">{s.summary}</span> },
          { header: a.common.colOrder, cell: (s) => s.order, className: "w-20 text-gray-400" },
        ]}
      />
    </>
  );
}
