import Link from "next/link";
import type { Product } from "@/features/products/types";
import { getMessages } from "@/shared/i18n/server";


/** جدول المنتجات المشمولة بالشهادة العضوية */
export async function OrganicDirectory({ products }: { products: Product[] }) {
  const { site: { certs: { table: t } } } = await getMessages();
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[520px] text-sm">
        <thead className="bg-gray-50 text-start text-xs text-gray-500">
          <tr><th className="px-6 py-4 font-semibold">#</th><th className="px-6 py-4 font-semibold">{t.product}</th><th className="px-6 py-4 font-semibold">{t.category}</th><th className="px-6 py-4 font-semibold">{t.forms}</th></tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((p, i) => (
            <tr key={p.id} className="hover:bg-primary-50/40">
              <td className="px-6 py-4 text-gray-400">{String(i + 1).padStart(2, "0")}</td>
              <td className="px-6 py-4 font-semibold"><Link href={`/products/${p.slug}`} className="hover:text-primary-700">{p.name}</Link></td>
              <td className="px-6 py-4 text-gray-600">{p.category.name}</td>
              <td className="px-6 py-4 text-gray-600">{t.formsValue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
