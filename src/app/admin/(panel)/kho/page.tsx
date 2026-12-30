import { SaveForm } from "@/components/admin/SaveForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { addStock } from "../../sales-actions";
import { when } from "../../status";

const box = "rounded-lg border border-gray-400 bg-white px-3 py-2 font-normal";
const REASON = { IMPORT: "Nhập hàng", SALE: "Bán", RETURN: "Trả lại", ADJUST: "Điều chỉnh" } as const;

export default async function Page() {
  await requireAdmin();
  const [products, sums, history] = await Promise.all([
    prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] }),
    prisma.stockMovement.groupBy({ by: ["productId"], _sum: { quantity: true } }),
    prisma.stockMovement.findMany({ include: { product: true, order: true }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 30 }),
  ]);
  const stock = new Map(sums.map((s) => [s.productId, s._sum.quantity ?? 0]));
  const name = (p: (typeof products)[number]) => `${p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"} mẫu ${p.number}: ${p.nameVi}`;

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Kho</h1>
      <SaveForm action={addStock} submitLabel="Ghi vào sổ kho" resetOnSuccess>
        <label className="grid grid-cols-[minmax(0,1fr)] gap-1 font-semibold">Mẫu chai<select name="productId" className={box}>{products.map((p) => <option key={p.id} value={p.id}>{name(p)}</option>)}</select></label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="grid gap-1 font-semibold">Loại<select name="reason" className={box}><option value="IMPORT">Nhập hàng</option><option value="RETURN">Khách trả lại</option><option value="ADJUST">Điều chỉnh (số âm là bớt)</option></select></label>
          <label className="grid gap-1 font-semibold">Số chai<input name="quantity" inputMode="numeric" required className={box} /></label>
          <label className="grid gap-1 font-semibold">Ghi chú<input name="note" className={box} /></label>
        </div>
      </SaveForm>

      <h2 className="mt-8 mb-2 text-xl font-bold">Tồn hiện tại</h2>
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {products.map((p) => {
          const n = stock.get(p.id) ?? 0;
          return <li key={p.id} className="flex justify-between gap-4 px-4 py-2"><span>{name(p)}</span><b className={n < 0 ? "text-red-700" : ""}>{n}</b></li>;
        })}
      </ul>
      <p className="mt-2 text-sm text-gray-500">Số âm nghĩa là đã bán nhiều hơn số đã nhập vào sổ.</p>

      <h2 className="mt-8 mb-2 text-xl font-bold">30 lần gần nhất</h2>
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {history.map((m) => (
          <li key={m.id} className="flex flex-wrap justify-between gap-2 px-4 py-2">
            <span>{when(m.createdAt)} · {REASON[m.reason]} · {name(m.product)}{m.order && ` · ${m.order.code}`}{m.note && ` · ${m.note}`}</span>
            <b>{m.quantity > 0 ? `+${m.quantity}` : m.quantity}</b>
          </li>
        ))}
        {history.length === 0 && <li className="px-4 py-2">Chưa có lần nhập xuất nào.</li>}
      </ul>
    </>
  );
}
