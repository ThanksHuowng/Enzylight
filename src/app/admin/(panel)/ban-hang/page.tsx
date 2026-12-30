import { ShoppingCart, UserRound } from "lucide-react";
import { card, input, label, PageHeader } from "@/components/admin/ui";
import { SaveForm } from "@/components/admin/SaveForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { createSale } from "../../sales-actions";


export default async function Page() {
  await requireAdmin();
  const products = await prisma.product.findMany({ where: { published: true }, orderBy: [{ line: "asc" }, { number: "asc" }] });
  return (
    <>
      <PageHeader icon={ShoppingCart} title="Bán tại quầy" hint="Nhập số lượng ở mẫu khách mua, bỏ trống mẫu không mua" />
      <SaveForm action={createSale} submitLabel="Ghi đơn, đã thu tiền">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,21rem),1fr))] gap-3">
          {products.map((p) => (
            <li key={p.id} className={`${card} flex min-w-0 gap-3 p-3 has-[input[name^=qty]:not(:placeholder-shown)]:border-green-700 has-[input[name^=qty]:not(:placeholder-shown)]:bg-green-50`}>
              <img src={p.image} alt="" className="h-24 w-16 shrink-0 rounded-lg bg-green-50 object-contain" />
              <div className="min-w-0 flex-1">
                <p className="leading-snug font-semibold">{p.nameVi}</p>
                <p className="mb-2 text-sm text-gray-500">{p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"}, mẫu {p.number}</p>
                <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2">
                  <label className={label}>Số lượng<input name={`qty-${p.id}`} inputMode="numeric" placeholder="0" className={input} /></label>
                  <label className={label}>Đơn giá (đ)<input name={`price-${p.id}`} inputMode="numeric" defaultValue={p.price ?? ""} className={input} /></label>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <section className={`${card} p-5`}>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><UserRound className="size-5 text-green-700" aria-hidden />Khách và thanh toán</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>Tên khách (không bắt buộc)<input name="name" className={input} /></label>
            <label className={label}>Số điện thoại (không bắt buộc)<input name="phone" type="tel" className={input} /></label>
            <label className={label}>Thanh toán<select name="method" className={input}><option value="CASH">Tiền mặt</option><option value="BANK_TRANSFER">Chuyển khoản</option></select></label>
            <label className={label}>Ghi chú<input name="note" className={input} /></label>
          </div>
        </section>
      </SaveForm>
    </>
  );
}
