"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { normalizePhone } from "@/lib/phone";
import type { State } from "./actions";

const fail = (message: string): State => ({ ok: false, message });
const whole = /^\d{1,9}$/;

type Item = { productId: number; productName: string; line: string; quantity: number; unitPrice: number; lineTotal: number };

/* Đọc các ô qty-<id> và price-<id> thành dòng hàng */
async function readItems(form: FormData): Promise<{ items: Item[]; subtotal: number } | { error: string }> {
  const items: Item[] = [];
  for (const p of await prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] })) {
    const quantity = String(form.get(`qty-${p.id}`) ?? "").trim();
    if (!quantity || quantity === "0") continue;
    const price = String(form.get(`price-${p.id}`) ?? "").trim();
    if (!whole.test(quantity)) return { error: `Số lượng của "${p.nameVi}" chỉ gồm chữ số.` };
    if (!whole.test(price) || Number(price) === 0) return { error: `Chưa nhập giá cho "${p.nameVi}", mẫu ${p.number}.` };
    items.push({ productId: p.id, productName: `${p.nameVi} (mẫu ${p.number})`, line: p.line, quantity: Number(quantity), unitPrice: Number(price), lineTotal: Number(quantity) * Number(price) });
  }
  if (items.length === 0) return { error: "Chưa chọn sản phẩm nào." };
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  if (subtotal > 2_000_000_000) return { error: "Tổng tiền quá lớn, kiểm tra lại số lượng và giá." };
  return { items, subtotal };
}

const money = z.string().trim().regex(/^\d{0,9}$/, "Phí giao và giảm giá chỉ gồm chữ số.").transform(Number);
const webOrderSchema = z.object({ shippingFee: money, discount: money, method: z.enum(["COD", "BANK_TRANSFER"]) });

/* Xử lý đơn web: chọn mẫu chai, chốt giá, ghi thanh toán và trừ kho trong cùng một giao dịch */
export async function confirmWebOrder(orderId: number, _state: State, form: FormData): Promise<State> {
  await requireAdmin();
  const parsed = webOrderSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const { shippingFee, discount, method } = parsed.data;
  const read = await readItems(form);
  if ("error" in read) return fail(read.error);
  const { items, subtotal } = read;
  const total = subtotal + shippingFee - discount;
  if (total <= 0) return fail("Giảm giá đang lớn hơn tiền hàng.");
  const paid = form.has("paid");

  try {
    const done = await prisma.$transaction(async (tx) => {
      // chỉ nhận đơn web chưa chốt giá, nên bấm hai lần cũng không trừ kho hai lần
      const claimed = await tx.order.updateMany({
        where: { id: orderId, source: "WEB", total: 0, status: { not: "CANCELLED" } },
        data: { status: "CONFIRMED", subtotal, shippingFee, discount, total },
      });
      if (claimed.count === 0) return false;
      await tx.orderItem.deleteMany({ where: { orderId } });
      await tx.orderItem.createMany({ data: items.map((i) => ({ ...i, orderId })) });
      await tx.payment.create({ data: { orderId, method, amount: total, status: paid ? "PAID" : "PENDING", paidAt: paid ? new Date() : null } });
      await tx.stockMovement.createMany({ data: items.map((i) => ({ productId: i.productId, quantity: -i.quantity, reason: "SALE" as const, orderId })) });
      return true;
    });
    if (!done) return fail("Đơn này đã được xử lý hoặc đã huỷ.");
  } catch (e) {
    console.error(e);
    return fail("Không lưu được, thử lại sau.");
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/don-hang");
}

const customerSchema = z.object({
  name: z.string().trim().max(100),
  phone: z.string().max(30).transform(normalizePhone).refine((v) => v === "" || (v.length >= 9 && v.length <= 11), "Số điện thoại không hợp lệ."),
  method: z.enum(["CASH", "BANK_TRANSFER"]),
  note: z.string().trim().max(1000),
});

/* Bán tại quầy: tạo đơn hoàn tất, ghi đã thu tiền và trừ kho trong cùng một giao dịch */
export async function createSale(_state: State, form: FormData): Promise<State> {
  await requireAdmin();
  const parsed = customerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const v = parsed.data;

  const read = await readItems(form);
  if ("error" in read) return fail(read.error);
  const { items, subtotal: total } = read;

  try {
    await prisma.$transaction(async (tx) => {
      // khách có số điện thoại thì gắn vào hồ sơ, không sửa hồ sơ đã có
      const customer = v.phone
        ? await tx.customer.upsert({ where: { phone: v.phone }, update: {}, create: { phone: v.phone, name: v.name || "Khách lẻ" } })
        : null;
      const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).replaceAll("-", "");
      const order = await tx.order.create({
        data: {
          code: `BH-${day}-${randomBytes(3).toString("hex").toUpperCase()}`,
          source: "COUNTER",
          status: "COMPLETED",
          customerId: customer?.id,
          shipName: v.name || customer?.name,
          shipPhone: v.phone || null,
          note: v.note || null,
          subtotal: total,
          total,
          items: { create: items },
          payments: { create: { method: v.method, status: "PAID", amount: total, paidAt: new Date() } },
        },
      });
      await tx.stockMovement.createMany({ data: items.map((i) => ({ productId: i.productId, quantity: -i.quantity, reason: "SALE" as const, orderId: order.id })) });
    });
  } catch (e) {
    console.error(e);
    return fail("Không lưu được, thử lại sau.");
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/don-hang");
}

const stockSchema = z.object({
  productId: z.coerce.number().int().positive(),
  reason: z.enum(["IMPORT", "RETURN", "ADJUST"]),
  quantity: z.string().trim().regex(/^-?\d{1,6}$/, "Số lượng chỉ gồm chữ số.").transform(Number).refine((n) => n !== 0, "Số lượng phải khác 0."),
  note: z.string().trim().max(190),
});

export async function addStock(_state: State, form: FormData): Promise<State> {
  await requireAdmin();
  const parsed = stockSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const v = parsed.data;
  if (v.quantity < 0 && v.reason !== "ADJUST") return fail("Chỉ khi điều chỉnh mới được nhập số âm.");
  try {
    await prisma.stockMovement.create({ data: { ...v, note: v.note || null } });
  } catch (e) {
    console.error(e);
    return fail("Không lưu được, thử lại sau.");
  }
  revalidatePath("/admin/kho");
  return { ok: true, message: "Đã ghi vào sổ kho." };
}

export async function issueInvoice(form: FormData) {
  await requireAdmin();
  const orderId = z.coerce.number().int().positive().parse(form.get("orderId"));
  const order = await prisma.order.findUniqueOrThrow({ where: { id: orderId }, include: { invoice: true } });
  let id = order.invoice?.id;
  if (!id) {
    if (order.status === "CANCELLED" || order.total <= 0) redirect("/admin/don-hang");
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).replaceAll("-", "");
    id = (await prisma.invoice.create({
      data: { number: `HD-${day}-${String(order.id).padStart(4, "0")}`, orderId, buyerName: order.shipName ?? "Khách lẻ", buyerAddress: order.shipAddress, total: order.total },
    })).id;
  }
  redirect(`/admin/hoa-don/${id}`);
}
