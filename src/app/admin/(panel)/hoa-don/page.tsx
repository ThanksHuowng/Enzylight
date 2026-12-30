import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { when } from "../../status";

export default async function Page() {
  await requireAdmin();
  const invoices = await prisma.invoice.findMany({ include: { order: true }, orderBy: { issuedAt: "desc" }, take: 100 });
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Hóa đơn ({invoices.length})</h1>
      {invoices.length === 0 && <p>Chưa có hóa đơn. Vào Đơn hàng, bấm “Xuất hóa đơn” ở đơn đã có tiền.</p>}
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {invoices.map((i) => (
          <li key={i.id}>
            <Link href={`/admin/hoa-don/${i.id}`} className="flex flex-wrap justify-between gap-2 p-4 hover:bg-green-50">
              <span><b>{i.number}</b> · {i.buyerName} <small className="text-gray-500">{when(i.issuedAt)} · đơn {i.order.code}{i.status === "CANCELLED" && " · đã huỷ"}</small></span>
              <b>{formatPrice(i.total)}</b>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
