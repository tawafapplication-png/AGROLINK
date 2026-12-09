import { DataTable, DeleteButton, Flash, PageHeader } from "@/features/admin";
import type { Certificate } from "@/features/certificates";
import { deleteCertificate } from "@/features/certificates/admin/actions";
import { getCertificates } from "@/features/certificates/server/queries";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.certificates };
}

export default async function AdminCertificates({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, rows, { admin: a }] = await Promise.all([searchParams, getCertificates(), getMessages()]);
  const t = a.certificates;
  return (
    <>
      <PageHeader title={a.nav.certificates} newHref="/admin/certificates/new" newLabel={t.new} />
      <Flash status={status} />
      <DataTable<Certificate>
        rows={rows}
        editHref={(c) => `/admin/certificates/${c.id}`}
        actions={(c) => <DeleteButton action={deleteCertificate} id={c.id} />}
        columns={[
          { header: t.colCode, cell: (c) => <span className="font-semibold"><span dir="ltr">{c.code}</span></span> },
          { header: t.colNumber, cell: (c) => <span className="text-gray-500"><span dir="ltr">{c.number}</span></span> },
          { header: t.colValid, cell: (c) => c.validUntil },
          { header: "PDF", cell: (c) => (c.pdfUrl ? "✓" : "—") },
        ]}
      />
    </>
  );
}
