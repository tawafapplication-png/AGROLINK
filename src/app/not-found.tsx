import { ButtonLink } from "@/shared/components/ui";
import { getMessages } from "@/shared/i18n/server";

export default async function NotFound() {
  const { site: { notFound: n } } = await getMessages();
  return (
    <section className="section-py text-center">
      <p className="text-6xl font-bold text-primary-700">404</p>
      <h1 className="mt-4 text-2xl font-bold">{n.title}</h1>
      <ButtonLink href="/" className="mt-8">{n.back}</ButtonLink>
    </section>
  );
}
