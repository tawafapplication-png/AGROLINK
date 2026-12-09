import { notFound } from "next/navigation";
import { DeleteButton, PageHeader } from "@/features/admin";
import { deleteCertificate } from "@/features/certificates/admin/actions";
import { CertificateForm } from "@/features/certificates/admin/certificate-form";
import { getCertificateById } from "@/features/certificates/server/queries";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const [cert, { admin: a }] = await Promise.all([getCertificateById((await params).id), getMessages()]);
  return { title: cert ? fmt(a.certificates.editTitle, { name: cert.code }) : a.common.notFound };
}

export default async function EditCertificate({ params }: { params: Promise<{ id: string }> }) {
  const [cert, { admin: a }] = await Promise.all([getCertificateById((await params).id), getMessages()]);
  if (!cert) notFound();
  return (
    <>
      <PageHeader title={cert.code} back={{ href: "/admin/certificates", label: a.nav.certificates }}>
        <DeleteButton action={deleteCertificate} id={cert.id} label={a.certificates.deleteOne} />
      </PageHeader>
      <CertificateForm cert={cert} />
    </>
  );
}
