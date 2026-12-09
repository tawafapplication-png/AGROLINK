import { DataTable, PageHeader } from "@/features/admin";
import { getLegalDocs } from "@/features/legal/server/queries";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.legal };
}

export default async function LegalIndex() {
  const [docs, { admin: a }] = await Promise.all([getLegalDocs(), getMessages()]);
  const rows = docs.map((d) => ({ ...d, id: d.slug }));
  return (
    <>
      <PageHeader title={a.nav.legal} />
      <DataTable
        rows={rows}
        editHref={(d) => `/admin/legal/${d.slug}`}
        columns={[
          { header: a.legal.colPage, cell: (d) => <span className="font-semibold">{d.title}</span> },
          { header: a.common.colSlug, cell: (d) => <span className="text-gray-500"><span dir="ltr">/{d.slug}</span></span> },
          { header: a.legal.colUpdated, cell: (d) => d.updated },
        ]}
      />
    </>
  );
}
