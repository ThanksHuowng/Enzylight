import type { Product } from "@/generated/prisma/client";
import { saveProduct } from "@/app/admin/actions";
import { BadgeDollarSign, Eye, FileText, Images, Info, Languages, Layers, Search, Sparkles, Tag, type LucideIcon } from "lucide-react";
import { Check, Field } from "./fields";
import { Image } from "./ImageField";
import { SaveForm } from "./SaveForm";
import { card, input } from "./ui";

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <section className={`${card} grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-4 p-5`}>
      <h2 className="flex items-center gap-2 border-b border-gray-100 pb-3 text-lg font-bold"><Icon className="size-5 text-green-700" aria-hidden />{title}</h2>
      {children}
    </section>
  );
}

const pair = "grid gap-4 sm:grid-cols-2";

/* Màn rộng chia hai cột: bên trái là thông tin, bên phải là ảnh và hiển thị */
export function ProductForm({ product: p }: { product?: Product }) {
  const dishes = p?.dishes.split(",") ?? [];
  return (
    <SaveForm action={saveProduct.bind(null, p?.id ?? null)}>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Section icon={Info} title="Thông tin mẫu chai">
          <div className={pair}>
            <label className="grid content-start gap-1 font-semibold"><span className="flex items-center gap-2"><Layers className="size-4 text-green-700" aria-hidden />Dòng sản phẩm</span>
              {p
                ? <><input type="hidden" name="line" value={p.line} /><span className="rounded-lg bg-gray-100 px-3 py-2 font-normal">{p.line === "rua-chen" ? "Nước rửa chén" : "Nước rửa thực phẩm"}, mẫu {p.number}</span></>
                : <select name="line" className={input}><option value="rua-chen">Nước rửa chén</option><option value="rua-thuc-pham">Nước rửa thực phẩm</option></select>}
            </label>
            <Field icon={BadgeDollarSign} label="Giá bán (đồng)" name="price" value={p?.price ?? ""} inputMode="numeric" />
          </div>
          <div className={pair}>
            <Field icon={Tag} label="Tên (tiếng Việt)" name="nameVi" value={p?.nameVi} required />
            <Field icon={Languages} label="Tên (tiếng Anh)" name="nameEn" value={p?.nameEn} />
          </div>
          <Field icon={Search} label="Từ khoá tìm kiếm" name="keywords" value={p?.keywords} />
          <fieldset className="flex flex-wrap gap-x-5 gap-y-2"><legend className="mb-2 flex items-center gap-2 font-semibold"><Sparkles className="size-4 text-green-700" aria-hidden />Dùng để rửa</legend>
            <Check label="Chén đĩa" name="dish-dish" checked={dishes.includes("dish")} />
            <Check label="Rau củ" name="dish-veg" checked={dishes.includes("veg")} />
            <Check label="Thịt cá" name="dish-meat" checked={dishes.includes("meat")} />
          </fieldset>
          <Check icon={Eye} label="Hiện trên website" name="published" checked={p?.published ?? true} />
        </Section>
        <Section icon={Images} title="Hình ảnh">
          <Image current={p?.image} />
          <Field icon={FileText} label="Mô tả ảnh (tiếng Việt)" name="altVi" value={p?.altVi} rows={2} required />
          <Field icon={Languages} label="Mô tả ảnh (tiếng Anh)" name="altEn" value={p?.altEn} rows={2} />
        </Section>
      </div>
    </SaveForm>
  );
}
