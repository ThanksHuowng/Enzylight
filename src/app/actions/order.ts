"use server";

import { randomBytes } from "node:crypto";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { normalizePhone } from "@/lib/phone";

/* Hai form công khai. Ai cũng gọi được, nên kiểm tra lại mọi thứ ở máy chủ. */
export type SubmitResult = { ok: true; code?: string } | { ok: false };

const name = z.string().trim().min(1).max(100);
const phone = z.string().max(30).transform(normalizePhone).pipe(z.string().min(9).max(11));
const note = z.string().trim().max(1000).optional().default("");
const quantity = z.coerce.number().int().min(0).max(999);
// ô bẫy: người thật không thấy nên để trống, máy gửi rác thì hay điền
const trap = z.string().max(0).optional();

const retail = z.object({ name, phone, address: z.string().trim().min(1).max(500), dish: quantity, food: quantity, note, website: trap })
  .refine((v) => v.dish + v.food > 0);
const dealer = z.object({ name, phone, email: z.union([z.literal(""), z.email().max(190)]), province: z.string().trim().min(1).max(100), businessType: z.string().trim().min(1).max(100), note, website: trap });

const HOUR = 60 * 60 * 1000;
const LIMIT = 5; // số lần tối đa mỗi số điện thoại trong một giờ

/* Khách đã có thì giữ nguyên thông tin cũ: form công khai không được sửa hồ sơ chỉ vì biết số điện thoại.
   Thông tin mới nhập vẫn nằm trong đơn hàng. */
const findOrCreate = (data: { phone: string; name: string; email?: string; address?: string; province?: string }) =>
  prisma.customer.upsert({ where: { phone: data.phone }, update: {}, create: data });

export async function submitOrder(input: unknown): Promise<SubmitResult> {
  const parsed = retail.safeParse(input);
  if (!parsed.success) return { ok: false };
  const v = parsed.data;
  try {
    const customer = await findOrCreate({ phone: v.phone, name: v.name, address: v.address });
    const recent = await prisma.order.count({ where: { customerId: customer.id, createdAt: { gte: new Date(Date.now() - HOUR) } } });
    if (recent >= LIMIT) return { ok: false };

    // Khách chọn theo loại, chưa chọn mẫu chai, nên chưa có đơn giá: để 0 là "chưa báo giá"
    const items = ([["rua-chen", "Nước rửa chén", v.dish], ["rua-thuc-pham", "Nước rửa thực phẩm", v.food]] as const)
      .filter(([, , qty]) => qty > 0)
      .map(([line, productName, qty]) => ({ line, productName, quantity: qty, unitPrice: 0, lineTotal: 0 }));
    const day = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).replaceAll("-", "");
    const code = `DH-${day}-${randomBytes(3).toString("hex").toUpperCase()}`;

    await prisma.order.create({
      data: { code, customerId: customer.id, shipName: v.name, shipPhone: v.phone, shipAddress: v.address, note: v.note || null, subtotal: 0, total: 0, items: { create: items } },
    });
    return { ok: true, code };
  } catch (e) {
    console.error(e);
    return { ok: false };
  }
}

export async function submitDealerRequest(input: unknown): Promise<SubmitResult> {
  const parsed = dealer.safeParse(input);
  if (!parsed.success) return { ok: false };
  const v = parsed.data;
  try {
    const customer = await findOrCreate({ phone: v.phone, name: v.name, email: v.email || undefined, province: v.province });
    const recent = await prisma.dealerRequest.count({ where: { customerId: customer.id, createdAt: { gte: new Date(Date.now() - HOUR) } } });
    if (recent >= LIMIT) return { ok: false };
    // email và tỉnh ghi kèm vào ghi chú phòng khi hồ sơ khách đã có từ trước
    const details = [v.email && `Email: ${v.email}`, `Tỉnh, thành phố: ${v.province}`, `Tên: ${v.name}`, v.note].filter(Boolean).join("\n");
    await prisma.dealerRequest.create({ data: { customerId: customer.id, businessType: v.businessType, note: details } });
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false };
  }
}
