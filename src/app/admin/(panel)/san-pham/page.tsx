import { Package, Plus } from "lucide-react";
import { Badge, card, PageHeader, primary } from "@/components/admin/ui";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";

export default async function Page() {
  await requireAdmin();
  const products = await prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] });
  return (
    <>
      <PageHeader icon={Package} title="Sản phẩm" hint={`${products.length} mẫu chai, bấm vào để sửa`}>
        <Link href="/admin/san-pham/moi" className={primary}><Plus className="size-5" aria-hidden />Thêm mẫu chai</Link>
      </PageHeader>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {products.map((p) => (
          <li key={p.id} className="min-w-0">
            <Link href={`/admin/san-pham/${p.id}`} className={`${card} flex h-full flex-col gap-2 p-3 hover:border-green-700`}>
              <img src={p.image} alt="" className="aspect-[3/4] w-full rounded-xl bg-green-50 object-contain" />
              <span className="flex flex-wrap gap-1.5">
                <Badge tone={p.line === "rua-chen" ? "amber" : "green"}>{p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"}</Badge>
                {!p.published && <Badge tone="red">Đang ẩn</Badge>}
              </span>
              <span className="leading-snug font-semibold">{p.nameVi}</span>
              <span className="mt-auto flex justify-between gap-2 text-sm text-gray-500"><span>Mẫu {p.number}</span><b className={p.price === null ? "font-normal" : "text-green-800"}>{p.price === null ? "Chưa có giá" : formatPrice(p.price)}</b></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
