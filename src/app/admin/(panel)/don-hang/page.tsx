import { Banknote, CircleDollarSign, ClipboardCheck, Droplets, MapPin, Phone, ReceiptText, ShoppingBag, Sprout, Users } from "lucide-react";
import { StatusForm } from "@/components/admin/StatusForm";
import { Badge, card, Empty, PageHeader, primary, secondary, type Tone } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { setOrderStatus } from "../../order-actions";
import Link from "next/link";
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

  const icons = [ShoppingBag, Droplets, Sprout, CircleDollarSign, Users];
  const tone: Record<keyof typeof ORDER_STATUS, Tone> = { NEW: "amber", CONFIRMED: "blue", SHIPPING: "blue", COMPLETED: "green", CANCELLED: "red" };

  return (
    <>
      <PageHeader icon={ShoppingBag} title="Đơn hàng" hint="Số liệu 30 ngày gần nhất, không tính đơn đã huỷ" />
      <dl className="mb-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {stats.map(([name, value], i) => {
          const Icon = icons[i];
          return (
            <div key={name} className={`${card} p-4`}>
              <dt className="flex items-center justify-between gap-2 text-sm text-gray-500">{name}<Icon className="size-5 shrink-0 text-green-700" aria-hidden /></dt>
              <dd className="mt-2 text-2xl font-bold">{value}</dd>
            </div>
          );
        })}
      </dl>
      <p className="mb-5 text-sm text-gray-500">Đơn đặt trên web chưa có giá, nên doanh thu chỉ cộng những đơn đã có tiền.</p>
      {orders.length === 0 && <Empty icon={ShoppingBag}>Chưa có đơn nào.</Empty>}
      <ul className="grid gap-3">
        {orders.map((o) => (
          <li key={o.id} className={`${card} p-4`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <b>{o.code}</b>
              <Badge tone={tone[o.status]}>{ORDER_STATUS[o.status]}</Badge>
              <Badge>{o.source === "WEB" ? "Đặt trên web" : "Bán tại quầy"}</Badge>
              <span className="text-sm text-gray-500">{when(o.createdAt)}</span>
              <div className="ml-auto"><StatusForm action={setOrderStatus} id={o.id} value={o.status} options={ORDER_STATUS} /></div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              <span className="font-semibold">{o.shipName ?? "Khách lẻ tại quầy"}</span>
              {o.shipPhone && <a className="inline-flex items-center gap-1.5 hover:underline" href={`tel:${o.shipPhone}`}><Phone className="size-4 text-gray-400" aria-hidden />{o.shipPhone}</a>}
              {o.shipAddress && <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-gray-400" aria-hidden />{o.shipAddress}</span>}
            </div>
            {o.note && <p className="mt-1 text-gray-600">Lời nhắn: {o.note}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-3">
              <span>{o.items.map((i) => `${i.quantity} chai ${i.productId || !i.line ? i.productName : LINE[i.line as keyof typeof LINE]}`).join(", ")}</span>
              <b className="ml-auto inline-flex items-center gap-1.5 text-lg"><Banknote className="size-5 text-green-700" aria-hidden />{o.total ? formatPrice(o.total) : "Chưa báo giá"}</b>
              {o.source === "WEB" && o.total === 0 && o.status !== "CANCELLED" && (
                <Link href={`/admin/don-hang/${o.id}`} className={primary}><ClipboardCheck className="size-4" aria-hidden />Xử lý đơn</Link>
              )}
              {(o.invoice || (o.total > 0 && o.status !== "CANCELLED")) && (
                <form action={issueInvoice}>
                  <input type="hidden" name="orderId" value={o.id} />
                  <button type="submit" className={secondary}><ReceiptText className="size-4" aria-hidden />{o.invoice ? o.invoice.number : "Xuất hóa đơn"}</button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
      {orders.length === 100 && <p className="mt-3 text-sm text-gray-500">Chỉ hiện 100 đơn mới nhất.</p>}
    </>
  );
}
