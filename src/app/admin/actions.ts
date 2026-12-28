"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveImage } from "@/lib/uploads";

export type State = { ok: boolean; message: string } | null;

const text = z.string().trim().min(1, "Còn ô tiếng Việt chưa điền.");
const optional = z.string().trim();

const productSchema = z.object({
  line: z.enum(["rua-chen", "rua-thuc-pham"]),
  nameVi: text, nameEn: optional, altVi: text, altEn: optional, keywords: optional,
  price: z.string().trim().regex(/^\d{0,9}$/, "Giá chỉ gồm chữ số, ví dụ 45000."),
});

const articleSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Đường dẫn chỉ gồm chữ thường không dấu, số và dấu gạch ngang."),
  titleVi: text, titleEn: optional, summaryVi: text, summaryEn: optional,
  leadVi: text, leadEn: optional, bodyVi: text, bodyEn: optional,
  imageAltVi: optional, imageAltEn: optional,
  position: z.coerce.number().int().min(0).max(9999),
});

function fail(e: unknown): State {
  if (e instanceof z.ZodError) return { ok: false, message: e.issues[0].message };
  if (typeof e === "object" && e && "code" in e && e.code === "P2002") return { ok: false, message: "Đường dẫn này đã có bài khác dùng." };
  if (e instanceof Error && /^(Ảnh|Chỉ nhận)/.test(e.message)) return { ok: false, message: e.message };
  console.error(e);
  return { ok: false, message: "Không lưu được, thử lại sau." };
}

export async function saveProduct(id: number | null, _state: State, form: FormData): Promise<State> {
  await requireAdmin();
  let created: number | null = null;
  try {
    const v = productSchema.parse(Object.fromEntries(form));
    const image = await saveImage(form.get("file"));
    const data = {
      nameVi: v.nameVi, nameEn: v.nameEn, altVi: v.altVi, altEn: v.altEn, keywords: v.keywords,
      price: v.price ? Number(v.price) : null,
      dishes: ["dish", "veg", "meat"].filter((d) => form.has(`dish-${d}`)).join(","),
      published: form.has("published"),
    };
    if (id === null) {
      if (!image) return { ok: false, message: "Sản phẩm mới cần có ảnh." };
      const last = await prisma.product.aggregate({ where: { line: v.line }, _max: { number: true } });
      created = (await prisma.product.create({ data: { ...data, line: v.line, number: (last._max.number ?? 0) + 1, image } })).id;
    } else {
      await prisma.product.update({ where: { id }, data: { ...data, ...(image && { image }) } });
    }
    revalidatePath("/", "layout");
  } catch (e) {
    return fail(e);
  }
  if (created) redirect(`/admin/san-pham/${created}`);
  return { ok: true, message: "Đã lưu." };
}

export async function saveArticle(id: number | null, _state: State, form: FormData): Promise<State> {
  await requireAdmin();
  let created: number | null = null;
  try {
    const v = articleSchema.parse(Object.fromEntries(form));
    const image = await saveImage(form.get("file"));
    const data = { ...v, published: form.has("published") };
    if (id === null) {
      if (!image) return { ok: false, message: "Bài mới cần có ảnh." };
      const links = [{ labelVi: "Đặt hàng", labelEn: "Order", href: "/lien-he", className: "btn", order: null }];
      created = (await prisma.article.create({ data: { ...data, image, links } })).id;
    } else {
      await prisma.article.update({ where: { id }, data: { ...data, ...(image && { image }) } });
    }
    revalidatePath("/", "layout");
  } catch (e) {
    return fail(e);
  }
  if (created) redirect(`/admin/bai-viet/${created}`);
  return { ok: true, message: "Đã lưu." };
}
