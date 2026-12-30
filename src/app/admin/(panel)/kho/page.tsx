import Link from "next/link";
import { ClipboardList, History, PackagePlus, Warehouse } from "lucide-react";
import { Chips, filterUrl, matches, readChoice, readText, SearchBox } from "@/components/admin/filters";
import { Badge, card, input, label, PageHeader, Table, td, type Tone } from "@/components/admin/ui";
import { SaveForm } from "@/components/admin/SaveForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { addStock } from "../../sales-actions";
import { when } from "../../status";

const REASON = { IMPORT: "Nhập hàng", SALE: "Bán", RETURN: "Trả lại", ADJUST: "Điều chỉnh" } as const;
const LINE = { "rua-chen": "Rửa chén", "rua-thuc-pham": "Rửa thực phẩm" } as const;
const STATE = { con: "Còn hàng", het: "Hết hàng", am: "Âm kho" } as const;

/* Bộ lọc nằm trên địa chỉ: ?q= &dong= &ton= cho bảng tồn, &loai= cho lịch sử */
const PATH = "/admin/kho";

export default async function Page({ searchParams }: PageProps<"/admin/kho">) {
  await requireAdmin();
  const params = await searchParams;
  const filters = { q: readText(params.q), dong: readChoice(params.dong, LINE), ton: readChoice(params.ton, STATE), loai: readChoice(params.loai, REASON) };

  const [products, sums, history] = await Promise.all([
    prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] }),
    prisma.stockMovement.groupBy({ by: ["productId", "reason"], _sum: { quantity: true } }),
    prisma.stockMovement.findMany({
      where: filters.loai ? { reason: filters.loai as keyof typeof REASON } : {},
      include: { product: true, order: true }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 30,
    }),
  ]);
  const sum = (id: number, reason: keyof typeof REASON) => sums.find((s) => s.productId === id && s.reason === reason)?._sum.quantity ?? 0;
  const name = (p: (typeof products)[number]) => `${LINE[p.line as keyof typeof LINE]} mẫu ${p.number}: ${p.nameVi}`;

  const rows = products
    .map((p) => {
      const imported = sum(p.id, "IMPORT"), sold = -sum(p.id, "SALE"), returned = sum(p.id, "RETURN"), adjusted = sum(p.id, "ADJUST");
      return { p, imported, sold, returned, adjusted, stock: imported - sold + returned + adjusted };
    })
    .filter(({ p, stock }) =>
      (!filters.dong || p.line === filters.dong) &&
      (!filters.ton || (filters.ton === "con" ? stock > 0 : filters.ton === "het" ? stock === 0 : stock < 0)) &&
      matches(name(p), filters.q));
  const filtered = !!(filters.q || filters.dong || filters.ton);

  const tone: Record<keyof typeof REASON, Tone> = { IMPORT: "green", SALE: "blue", RETURN: "amber", ADJUST: "gray" };
  const title = "flex items-center gap-2 text-lg font-bold";
  const num = `${td} text-right tabular-nums`;

  return (
    <>
      <PageHeader icon={Warehouse} title="Kho" hint="Xem tồn từng mẫu chai và ghi nhập xuất" />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3">
          <h2 className={title}><ClipboardList className="size-5 text-green-700" aria-hidden />Tồn hiện tại</h2>
          <div className={`${card} grid gap-3 p-4`}>
            <SearchBox path={PATH} filters={filters} label="Tìm theo tên hoặc mẫu" clear={filtered ? filterUrl(PATH, filters, { q: "", dong: "", ton: "" }) : null} />
            <Chips title="Loại" name="dong" options={LINE} path={PATH} filters={filters} />
            <Chips title="Tồn" name="ton" options={STATE} path={PATH} filters={filters} />
          </div>
          <p className="text-sm text-gray-500">{rows.length} trên {products.length} mẫu · tổng tồn {rows.reduce((t, r) => t + r.stock, 0)} chai</p>
          <Table head={[["Mẫu chai"], ["Loại"], ["Nhập", true], ["Bán", true], ["Trả lại", true], ["Điều chỉnh", true], ["Tồn", true]]}>
            {rows.map(({ p, imported, sold, returned, adjusted, stock }) => (
              <tr key={p.id} className="hover:bg-green-50">
                <td className={`${td} min-w-60`}>
                  <span className="flex items-center gap-3">
                    <img src={p.image} alt="" className="h-12 w-9 shrink-0 object-contain" />
                    <span><Link href={`/admin/san-pham/${p.id}`} className="font-semibold hover:underline">{p.nameVi}</Link><small className="block text-gray-500">Mẫu {p.number}</small></span>
                  </span>
                </td>
                <td className={td}><Badge tone={p.line === "rua-chen" ? "amber" : "green"}>{LINE[p.line as keyof typeof LINE]}</Badge></td>
                <td className={num}>{imported}</td>
                <td className={num}>{sold}</td>
                <td className={num}>{returned}</td>
                <td className={num}>{adjusted}</td>
                <td className={`${td} text-right`}><Badge tone={stock < 0 ? "red" : stock === 0 ? "gray" : "green"}>{stock} chai</Badge></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td className={td} colSpan={7}>Không có mẫu nào khớp bộ lọc.</td></tr>}
          </Table>
        </section>

        {/* màn hẹp thì ô ghi sổ nằm trên bảng cho dễ thấy */}
        <aside className={`${card} min-w-0 p-5 max-xl:order-first xl:sticky xl:top-6`}>
          <h2 className={`${title} mb-4`}><PackagePlus className="size-5 text-green-700" aria-hidden />Ghi sổ kho</h2>
          <SaveForm action={addStock} submitLabel="Ghi vào sổ kho" resetOnSuccess>
            <label className={label}>Mẫu chai<select name="productId" className={input}>{products.map((p) => <option key={p.id} value={p.id}>{name(p)}</option>)}</select></label>
            <label className={label}>Loại<select name="reason" className={input}><option value="IMPORT">Nhập hàng</option><option value="RETURN">Khách trả lại</option><option value="ADJUST">Điều chỉnh (số âm là bớt)</option></select></label>
            <label className={label}>Số chai<input name="quantity" inputMode="numeric" required className={input} /></label>
            <label className={label}>Ghi chú<input name="note" className={input} /></label>
          </SaveForm>
        </aside>
      </div>

      <section className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={title}><History className="size-5 text-green-700" aria-hidden />Lịch sử nhập xuất (30 lần gần nhất)</h2>
          <Chips title="Loại" name="loai" options={REASON} path={PATH} filters={filters} />
        </div>
        <Table head={[["Lúc"], ["Loại"], ["Mẫu chai"], ["Ghi chú"], ["Số chai", true]]}>
          {history.map((m) => (
            <tr key={m.id}>
              <td className={`${td} whitespace-nowrap text-gray-500`}>{when(m.createdAt)}</td>
              <td className={td}><Badge tone={tone[m.reason]}>{REASON[m.reason]}</Badge></td>
              <td className={`${td} min-w-56`}>{name(m.product)}</td>
              <td className={`${td} text-gray-600`}>{[m.order?.code, m.note].filter(Boolean).join(" · ") || "—"}</td>
              <td className={`${num} font-bold`}>{m.quantity > 0 ? `+${m.quantity}` : m.quantity}</td>
            </tr>
          ))}
          {history.length === 0 && <tr><td className={td} colSpan={5}>Chưa có lần nhập xuất nào.</td></tr>}
        </Table>
      </section>
    </>
  );
}
