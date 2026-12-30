import { notFound, redirect } from "next/navigation";
import { ClipboardCheck, MapPin, Phone, Wallet } from "lucide-react";
import { SaveForm } from "@/components/admin/SaveForm";
import { Badge, card, input, label, PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { confirmWebOrder } from "../../../sales-actions";
import { when } from "../../../status";

const LINE = { "rua-chen": "Nước rửa chén", "rua-thuc-pham": "Nước rửa thực phẩm" } as const;

export default async function Page({ params }: PageProps<"/admin/don-hang/[id]">) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  const order = await prisma.order.findUnique({ where: { id }, include: { items: true } });
  if (!order) notFound();
  // chỉ đơn web chưa chốt giá mới vào đây được
  if (order.source !== "WEB" || order.total > 0 || order.status === "CANCELLED") redirect("/admin/don-hang");

  const [products, sums] = await Promise.all([
    prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] }),
    prisma.stockMovement.groupBy({ by: ["productId"], _sum: { quantity: true } }),
  ]);
  const stock = new Map(sums.map((s) => [s.productId, s._sum.quantity ?? 0]));
  const wanted = order.items.map((i) => ({ line: i.line, quantity: i.quantity }));

  return (
    <>
      <PageHeader icon={ClipboardCheck} title={`Xử lý đơn ${order.code}`} hint={`Đặt trên web lúc ${when(order.createdAt)}`} back="/admin/don-hang" />
      <section className={`${card} mb-4 grid gap-2 p-5`}>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <b>{order.shipName}</b>
          <a className="inline-flex items-center gap-1.5 hover:underline" href={`tel:${order.shipPhone}`}><Phone className="size-4 text-gray-400" aria-hidden />{order.shipPhone}</a>
          <span className="inline-flex items-center gap-1.5"><MapPin className="size-4 text-gray-400" aria-hidden />{order.shipAddress}</span>
        </p>
        <p className="flex flex-wrap items-center gap-2">Khách cần:{wanted.map((w) => <Badge key={w.line} tone="amber">{w.quantity} chai {LINE[w.line as keyof typeof LINE]}</Badge>)}</p>
        {order.note && <p className="text-gray-600">Lời nhắn: {order.note}</p>}
      </section>

      <SaveForm action={confirmWebOrder.bind(null, order.id)} submitLabel="Xác nhận đơn và trừ kho">
        <p className="text-sm text-gray-500">Gọi khách để chọn mẫu chai và chốt giá, rồi nhập số lượng ở mẫu khách lấy.</p>
        {wanted.map((w) => (
          <fieldset key={w.line} className="m-0 min-w-0 border-0 p-0">
            <legend className="mb-2 p-0 font-bold">{LINE[w.line as keyof typeof LINE]}: khách cần {w.quantity} chai</legend>
            <Rows products={products.filter((p) => p.line === w.line)} stock={stock} />
          </fieldset>
        ))}
        {/* khách đổi ý qua điện thoại thì vẫn thêm được loại còn lại */}
        {Object.keys(LINE).filter((line) => !wanted.some((w) => w.line === line)).map((line) => (
          <details key={line}>
            <summary className="mb-2 cursor-pointer font-semibold text-green-800">Thêm {LINE[line as keyof typeof LINE].toLowerCase()}</summary>
            <Rows products={products.filter((p) => p.line === line)} stock={stock} />
          </details>
        ))}
        <section className={`${card} p-5`}>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><Wallet className="size-5 text-green-700" aria-hidden />Tiền và thanh toán</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={label}>Phí giao (đ)<input name="shippingFee" inputMode="numeric" placeholder="0" className={input} /></label>
            <label className={label}>Giảm giá (đ)<input name="discount" inputMode="numeric" placeholder="0" className={input} /></label>
            <label className={label}>Thanh toán<select name="method" className={input}><option value="COD">Trả khi nhận hàng</option><option value="BANK_TRANSFER">Chuyển khoản</option></select></label>
          </div>
          <label className="mt-3 flex cursor-pointer items-center gap-2"><input type="checkbox" name="paid" className="size-4 accent-green-700" />Đã nhận tiền</label>
        </section>
      </SaveForm>
    </>
  );
}

function Rows({ products, stock }: { products: { id: number; image: string; nameVi: string; number: number; price: number | null }[]; stock: Map<number, number> }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,21rem),1fr))] gap-3">
      {products.map((p) => (
        <li key={p.id} className={`${card} flex min-w-0 gap-3 p-3 has-[input[name^=qty]:not(:placeholder-shown)]:border-green-700 has-[input[name^=qty]:not(:placeholder-shown)]:bg-green-50`}>
          <img src={p.image} alt="" className="h-24 w-16 shrink-0 rounded-lg bg-green-50 object-contain" />
          <div className="min-w-0 flex-1">
            <p className="leading-snug font-semibold">{p.nameVi}</p>
            <p className="mb-2 text-sm text-gray-500">Mẫu {p.number} · còn {stock.get(p.id) ?? 0}</p>
            <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2">
              <label className={label}>Số lượng<input name={`qty-${p.id}`} inputMode="numeric" placeholder="0" className={input} /></label>
              <label className={label}>Đơn giá (đ)<input name={`price-${p.id}`} inputMode="numeric" defaultValue={p.price ?? ""} className={input} /></label>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
