import { SaveForm } from "@/components/admin/SaveForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { createSale } from "../../sales-actions";

const box = "rounded-lg border border-gray-400 bg-white px-3 py-2 font-normal";

export default async function Page() {
  await requireAdmin();
  const products = await prisma.product.findMany({ where: { published: true }, orderBy: [{ line: "asc" }, { number: "asc" }] });
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Bán tại quầy</h1>
      <SaveForm action={createSale} submitLabel="Ghi đơn, đã thu tiền">
        <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
          {products.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 p-3">
              <img src={p.image} alt="" className="h-14 w-10 object-contain" />
              <span className="min-w-40 flex-1">{p.nameVi}<small className="block text-gray-500">{p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"}, mẫu {p.number}</small></span>
              <label className="grid text-sm">Số lượng<input name={`qty-${p.id}`} inputMode="numeric" className={`${box} w-20`} /></label>
              <label className="grid text-sm">Đơn giá (đ)<input name={`price-${p.id}`} inputMode="numeric" defaultValue={p.price ?? ""} className={`${box} w-32`} /></label>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 font-semibold">Tên khách (không bắt buộc)<input name="name" className={box} /></label>
          <label className="grid gap-1 font-semibold">Số điện thoại (không bắt buộc)<input name="phone" type="tel" className={box} /></label>
          <label className="grid gap-1 font-semibold">Thanh toán<select name="method" className={box}><option value="CASH">Tiền mặt</option><option value="BANK_TRANSFER">Chuyển khoản</option></select></label>
          <label className="grid gap-1 font-semibold">Ghi chú<input name="note" className={box} /></label>
        </div>
      </SaveForm>
    </>
  );
}
