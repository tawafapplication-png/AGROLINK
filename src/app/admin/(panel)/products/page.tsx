import Form from "next/form";
import Link from "next/link";
import { Badge, DataTable, DeleteButton, Flash, PageHeader, Thumb } from "@/features/admin";
import type { Product } from "@/features/products";
import { deleteProduct, toggleProductPublished } from "@/features/products/admin/actions";
import { getCategories, getProducts } from "@/features/products/server/queries";
import { fmt } from "@/shared/i18n/config";
import { getMessages } from "@/shared/i18n/server";
import { cn } from "@/shared/lib/cn";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.products };
}

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ status?: string; category?: string; q?: string }> }) {
  const { status, category, q } = await searchParams;
  const [all, categories, { admin: a }] = await Promise.all([getProducts(undefined, { includeHidden: true }), getCategories(), getMessages()]);
  const t = a.products;
  const needle = q?.trim().toLocaleLowerCase();
  const rows = all.filter((p) => (!category || p.category.slug === category) && (!needle || p.name.toLocaleLowerCase().includes(needle) || p.slug.includes(needle)));
  const chip = (active: boolean) => cn("rounded-full border px-3 py-1 text-xs font-medium", active ? "border-primary-700 bg-primary-700 text-white" : "border-gray-300 bg-white text-gray-600 hover:border-primary-700");

  return (
    <>
      <PageHeader title={a.nav.products} description={fmt(t.count, { n: all.length })} newHref="/admin/products/new" newLabel={t.new} />
      <Flash status={status} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Link href="/admin/products" className={chip(!category)}>{a.common.all}</Link>
        {categories.map((c) => <Link key={c.id} href={`/admin/products?category=${c.slug}`} className={chip(category === c.slug)}>{c.name}</Link>)}
        {/* next/form: filters by client-side navigation (no full page reload / white flash). */}
        <Form action="/admin/products" className="ms-auto">
          {category && <input type="hidden" name="category" value={category} />}
          <input name="q" defaultValue={q} placeholder={t.searchPlaceholder} className="form-input !w-56 !py-2" />
        </Form>
      </div>
      <DataTable<Product>
        rows={rows}
        editHref={(p) => `/admin/products/${p.id}`}
        actions={(p) => <DeleteButton action={deleteProduct} id={p.id} />}
        columns={[
          { header: "", cell: (p) => <Thumb src={p.image} />, className: "w-16" },
          { header: t.colProduct, cell: (p) => <><p className="font-semibold">{p.name}</p><p className="text-xs text-gray-400"><span dir="ltr">/{p.slug}</span></p></> },
          { header: t.colCategory, cell: (p) => p.category.name },
          { header: t.colStatus, cell: (p) => (
            <div className="flex flex-wrap gap-1">
              <form action={toggleProductPublished.bind(null, p.id)}>
                <button type="submit" title={p.published ? t.clickToHide : t.clickToPublish} aria-label={fmt(p.published ? t.hideAria : t.publishAria, { name: p.name })} className="rounded-full transition hover:opacity-75">
                  {p.published ? <Badge tone="green">{t.published}</Badge> : <Badge tone="red">{t.hidden}</Badge>}
                </button>
              </form>
              {p.organic && <Badge tone="lime">{t.organic}</Badge>}
              {p.core && <Badge>{t.core}</Badge>}
            </div>
          ) },
          { header: a.common.colOrder, cell: (p) => p.order, className: "w-20 text-gray-400" },
        ]}
      />
    </>
  );
}
