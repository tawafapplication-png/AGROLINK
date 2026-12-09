import { DataTable, DeleteButton, Flash, PageHeader } from "@/features/admin";
import type { CategoryWithCount } from "@/features/products";
import { deleteCategory } from "@/features/products/admin/actions";
import { db } from "@/shared/db/prisma";
import { localize } from "@/shared/i18n/content";
import { I18N_FIELDS } from "@/shared/i18n/fields";
import { getLocale, getMessages } from "@/shared/i18n/server";

export async function generateMetadata() {
  return { title: (await getMessages()).admin.nav.categories };
}

export default async function AdminCategories({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, locale, { admin: a }] = await Promise.all([searchParams, getLocale(), getMessages()]);
  const t = a.categories;
  const rows: CategoryWithCount[] = (await db.category.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }], include: { _count: { select: { products: true } } },
  })).map(({ _count, ...c }) => ({ ...localize(c, locale, I18N_FIELDS.category), count: _count.products, cover: "" }));
  return (
    <>
      <PageHeader title={t.title} description={t.description} newHref="/admin/categories/new" newLabel={t.new} />
      <Flash status={status} />
      <DataTable<CategoryWithCount>
        rows={rows}
        editHref={(c) => `/admin/categories/${c.id}`}
        actions={(c) => <DeleteButton action={deleteCategory} id={c.id} />}
        columns={[
          { header: t.colName, cell: (c) => <span className="font-semibold">{c.name}</span> },
          { header: a.common.colSlug, cell: (c) => <span className="text-gray-500"><span dir="ltr">{c.slug}</span></span> },
          { header: t.colCount, cell: (c) => c.count },
          { header: a.common.colOrder, cell: (c) => c.order, className: "w-20 text-gray-400" },
        ]}
      />
    </>
  );
}
