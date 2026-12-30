import type { Product } from "@/generated/prisma/client";
import { saveProduct } from "@/app/admin/actions";
import { BadgeDollarSign, Eye, FileText, Languages, Layers, Search, Sparkles, Tag } from "lucide-react";
import { Check, Field } from "./fields";
import { Image } from "./ImageField";
import { SaveForm } from "./SaveForm";

export function ProductForm({ product: p }: { product?: Product }) {
  const dishes = p?.dishes.split(",") ?? [];
  return (
    <SaveForm action={saveProduct.bind(null, p?.id ?? null)}>
      <label className="grid gap-1 font-semibold"><span className="flex items-center gap-2"><Layers className="size-4 text-green-700" aria-hidden />Dòng sản phẩm</span>
        {p
          ? <><input type="hidden" name="line" value={p.line} /><span className="font-normal">{p.line === "rua-chen" ? "Nước rửa chén" : "Nước rửa thực phẩm"}, mẫu {p.number}</span></>
          : <select name="line" className="rounded-lg border border-gray-400 px-3 py-2 font-normal"><option value="rua-chen">Nước rửa chén</option><option value="rua-thuc-pham">Nước rửa thực phẩm</option></select>}
      </label>
      <Field icon={Tag} label="Tên (tiếng Việt)" name="nameVi" value={p?.nameVi} required />
      <Field icon={Languages} label="Tên (tiếng Anh)" name="nameEn" value={p?.nameEn} />
      <Field icon={BadgeDollarSign} label="Giá bán (đồng, để trống nếu chưa có)" name="price" value={p?.price ?? ""} inputMode="numeric" />
      <Image current={p?.image} />
      <Field icon={FileText} label="Mô tả ảnh (tiếng Việt)" name="altVi" value={p?.altVi} required />
      <Field icon={Languages} label="Mô tả ảnh (tiếng Anh)" name="altEn" value={p?.altEn} />
      <Field icon={Search} label="Từ khoá tìm kiếm" name="keywords" value={p?.keywords} />
      <fieldset className="flex gap-5"><legend className="mb-1 flex items-center gap-2 font-semibold"><Sparkles className="size-4 text-green-700" aria-hidden />Dùng để rửa</legend>
        <Check label="Chén đĩa" name="dish-dish" checked={dishes.includes("dish")} />
        <Check label="Rau củ" name="dish-veg" checked={dishes.includes("veg")} />
        <Check label="Thịt cá" name="dish-meat" checked={dishes.includes("meat")} />
      </fieldset>
      <Check icon={Eye} label="Hiện trên website" name="published" checked={p?.published ?? true} />
    </SaveForm>
  );
}
