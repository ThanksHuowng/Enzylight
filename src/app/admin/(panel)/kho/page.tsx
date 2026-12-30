import { ClipboardList, History, PackagePlus, Warehouse } from "lucide-react";
import { Badge, card, input, label, PageHeader, Table, td, type Tone } from "@/components/admin/ui";
import { SaveForm } from "@/components/admin/SaveForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { addStock } from "../../sales-actions";
import { when } from "../../status";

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

  const tone: Record<keyof typeof REASON, Tone> = { IMPORT: "green", SALE: "blue", RETURN: "amber", ADJUST: "gray" };
  const title = "mt-8 mb-3 flex items-center gap-2 text-lg font-bold";

  return (
    <>
      <PageHeader icon={Warehouse} title="Kho" hint="Ghi nhập xuất và xem tồn từng mẫu chai" />
      <section className={`${card} p-5`}>
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><PackagePlus className="size-5 text-green-700" aria-hidden />Ghi sổ kho</h2>
        <SaveForm action={addStock} submitLabel="Ghi vào sổ kho" resetOnSuccess>
          <label className={label}>Mẫu chai<select name="productId" className={input}>{products.map((p) => <option key={p.id} value={p.id}>{name(p)}</option>)}</select></label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={label}>Loại<select name="reason" className={input}><option value="IMPORT">Nhập hàng</option><option value="RETURN">Khách trả lại</option><option value="ADJUST">Điều chỉnh (số âm là bớt)</option></select></label>
            <label className={label}>Số chai<input name="quantity" inputMode="numeric" required className={input} /></label>
            <label className={label}>Ghi chú<input name="note" className={input} /></label>
          </div>
        </SaveForm>
      </section>

      <h2 className={title}><ClipboardList className="size-5 text-green-700" aria-hidden />Tồn hiện tại</h2>
      <Table head={[["Mẫu chai"], ["Tồn", true]]}>
        {products.map((p) => {
          const n = stock.get(p.id) ?? 0;
          return (
            <tr key={p.id}>
              <td className={td}><span className="flex items-center gap-3"><img src={p.image} alt="" className="h-12 w-9 shrink-0 object-contain" />{name(p)}</span></td>
              <td className={`${td} text-right`}><Badge tone={n < 0 ? "red" : n === 0 ? "gray" : "green"}>{n} chai</Badge></td>
            </tr>
          );
        })}
      </Table>
      <p className="mt-2 text-sm text-gray-500">Số âm nghĩa là đã bán nhiều hơn số đã nhập vào sổ.</p>

      <h2 className={title}><History className="size-5 text-green-700" aria-hidden />30 lần gần nhất</h2>
      <Table head={[["Lúc"], ["Loại"], ["Mẫu chai"], ["Ghi chú"], ["Số chai", true]]}>
        {history.map((m) => (
          <tr key={m.id}>
            <td className={`${td} whitespace-nowrap text-gray-500`}>{when(m.createdAt)}</td>
            <td className={td}><Badge tone={tone[m.reason]}>{REASON[m.reason]}</Badge></td>
            <td className={`${td} min-w-56`}>{name(m.product)}</td>
            <td className={`${td} text-gray-600`}>{[m.order?.code, m.note].filter(Boolean).join(" · ") || "—"}</td>
            <td className={`${td} text-right font-bold`}>{m.quantity > 0 ? `+${m.quantity}` : m.quantity}</td>
          </tr>
        ))}
        {history.length === 0 && <tr><td className={td} colSpan={5}>Chưa có lần nhập xuất nào.</td></tr>}
      </Table>
    </>
  );
}
