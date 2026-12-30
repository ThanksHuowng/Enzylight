import type { Article } from "@/generated/prisma/client";
import { saveArticle } from "@/app/admin/actions";
import { Check, Field } from "./fields";
import { Image } from "./ImageField";
import { SaveForm } from "./SaveForm";

export function ArticleForm({ article: a }: { article?: Article }) {
  return (
    <SaveForm action={saveArticle.bind(null, a?.id ?? null)}>
      <Field label="Đường dẫn, ví dụ ngam-rau" name="slug" value={a?.slug} required />
      <Field label="Thứ tự hiển thị (số nhỏ đứng trước)" name="position" type="number" value={a?.position ?? 0} />
      <Image current={a?.image} />
      <Field label="Mô tả ảnh (tiếng Việt)" name="imageAltVi" value={a?.imageAltVi} />
      <Field label="Mô tả ảnh (tiếng Anh)" name="imageAltEn" value={a?.imageAltEn} />
      {(["Vi", "En"] as const).map((l) => (
        <fieldset key={l} className="grid gap-4 rounded-xl border border-gray-300 p-4">
          <legend className="px-2 font-bold">{l === "Vi" ? "Tiếng Việt" : "Tiếng Anh (để trống thì hiện tiếng Việt)"}</legend>
          <Field label="Tiêu đề" name={`title${l}`} value={a?.[`title${l}`]} required={l === "Vi"} />
          <Field label="Tóm tắt" name={`summary${l}`} value={a?.[`summary${l}`]} rows={2} required={l === "Vi"} />
          <Field label="Đoạn mở bài" name={`lead${l}`} value={a?.[`lead${l}`]} rows={3} required={l === "Vi"} />
          <Field label="Nội dung: mỗi đoạn cách nhau một dòng trống, tiêu đề bắt đầu bằng ##" name={`body${l}`} value={a?.[`body${l}`]} rows={14} required={l === "Vi"} />
        </fieldset>
      ))}
      <Check label="Hiện trên website" name="published" checked={a?.published ?? true} />
    </SaveForm>
  );
}
