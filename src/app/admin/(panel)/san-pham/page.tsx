import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";

export default async function Page() {
  await requireAdmin();
  const products = await prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] });
  return (
    <>
      <div className="mb-4 flex items-center justify-between"><h1 className="text-2xl font-bold">Sản phẩm ({products.length})</h1><Link href="/admin/san-pham/moi" className="rounded-full bg-green-800 px-5 py-2 font-bold text-white">Thêm mẫu chai</Link></div>
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/san-pham/${p.id}`} className="flex items-center gap-4 p-3 hover:bg-green-50">
              <img src={p.image} alt="" className="h-16 w-12 object-contain" />
              <span className="flex-1">{p.nameVi}<small className="block text-gray-500">{p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"}, mẫu {p.number}{!p.published && " · đang ẩn"}</small></span>
              <b>{p.price === null ? "Chưa có giá" : formatPrice(p.price)}</b>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
