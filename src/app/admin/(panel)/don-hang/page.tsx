import { StatusForm } from "@/components/admin/StatusForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { setOrderStatus } from "../../order-actions";
import { issueInvoice } from "../../sales-actions";
import { daysAgo, ORDER_STATUS, when } from "../../status";

const LINE = { "rua-chen": "rửa chén", "rua-thuc-pham": "rửa thực phẩm" } as const;

export default async function Page() {
  await requireAdmin();
  const since = daysAgo(30);
  const live = { createdAt: { gte: since }, status: { not: "CANCELLED" as const } };
  const [orders, count, lines, revenue, customers] = await Promise.all([
    prisma.order.findMany({ include: { items: true, invoice: true }, orderBy: { createdAt: "desc" }, take: 100 }),
    prisma.order.count({ where: live }),
    prisma.orderItem.groupBy({ by: ["line"], where: { order: live }, _sum: { quantity: true } }),
    prisma.order.aggregate({ where: { createdAt: { gte: since }, status: "COMPLETED" }, _sum: { total: true } }),
    prisma.customer.count(),
  ]);
  const bottles = (line: string) => lines.find((l) => l.line === line)?._sum.quantity ?? 0;
  const stats = [
    ["Đơn trong 30 ngày", count],
    ["Chai rửa chén", bottles("rua-chen")],
    ["Chai rửa thực phẩm", bottles("rua-thuc-pham")],
    ["Doanh thu đơn hoàn tất", formatPrice(revenue._sum.total ?? 0)],
    ["Tổng số khách", customers],
  ];

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Đơn hàng</h1>
      <dl className="mb-2 grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-gray-200 bg-white p-3"><dt className="text-sm text-gray-500">{label}</dt><dd className="text-2xl font-bold">{value}</dd></div>
        ))}
      </dl>
      <p className="mb-5 text-sm text-gray-500">Không tính đơn đã huỷ. Đơn đặt trên web chưa có giá, nên doanh thu chỉ cộng những đơn đã có tiền.</p>
      {orders.length === 0 && <p>Chưa có đơn nào.</p>}
      <ul className="grid gap-3">
        {orders.map((o) => (
          <li key={o.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><b>{o.code}</b> <span className="text-sm text-gray-500">{when(o.createdAt)} · {o.source === "WEB" ? "đặt trên web" : "bán tại quầy"}</span></div>
              <StatusForm action={setOrderStatus} id={o.id} value={o.status} options={ORDER_STATUS} />
            </div>
            <p className="mt-2">{o.shipName ?? "Khách lẻ tại quầy"}{o.shipPhone && <> · <a className="underline" href={`tel:${o.shipPhone}`}>{o.shipPhone}</a></>}{o.shipAddress && ` · ${o.shipAddress}`}</p>
            <p>{o.items.map((i) => `${i.quantity} chai ${i.line ? LINE[i.line as keyof typeof LINE] : i.productName}`).join(", ")} · <b>{o.total ? formatPrice(o.total) : "Chưa báo giá"}</b></p>
            {o.note && <p className="text-gray-600">Lời nhắn: {o.note}</p>}
            {(o.invoice || (o.total > 0 && o.status !== "CANCELLED")) && (
              <form action={issueInvoice} className="mt-2">
                <input type="hidden" name="orderId" value={o.id} />
                <button type="submit" className="font-semibold text-green-800 underline">{o.invoice ? `Xem hóa đơn ${o.invoice.number}` : "Xuất hóa đơn"}</button>
              </form>
            )}
          </li>
        ))}
      </ul>
      {orders.length === 100 && <p className="mt-3 text-sm text-gray-500">Chỉ hiện 100 đơn mới nhất.</p>}
    </>
  );
}
