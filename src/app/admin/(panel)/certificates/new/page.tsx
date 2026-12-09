import { PageHeader } from "@/features/admin";
import { CertificateForm } from "@/features/certificates/admin/certificate-form";
import { getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.certificates.new };
}

export default async function NewCertificate() {
  const { admin: a } = await getMessages();
  return (<><PageHeader title={a.certificates.new} back={{ href: "/admin/certificates", label: a.nav.certificates }} /><CertificateForm /></>);
}
