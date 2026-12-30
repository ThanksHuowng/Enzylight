"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ORDER_STATUS, REQUEST_STATUS } from "./status";

const id = z.coerce.number().int().positive();

export async function setOrderStatus(form: FormData) {
  await requireAdmin();
  const v = z.object({ id, status: z.enum(Object.keys(ORDER_STATUS) as [keyof typeof ORDER_STATUS]) }).parse(Object.fromEntries(form));
  await prisma.$transaction(async (tx) => {
    // đơn đã huỷ thì không mở lại, để kho và tiền không bị tính hai lần
    const changed = await tx.order.updateMany({ where: { id: v.id, status: { not: "CANCELLED" } }, data: { status: v.status } });
    if (changed.count === 0) return;
    // đơn hoàn tất nghĩa là đã thu được tiền
    if (v.status === "COMPLETED") await tx.payment.updateMany({ where: { orderId: v.id, status: "PENDING" }, data: { status: "PAID", paidAt: new Date() } });
    if (v.status !== "CANCELLED") return;
    const sold = await tx.stockMovement.findMany({ where: { orderId: v.id, reason: "SALE" } });
    if (sold.length) await tx.stockMovement.createMany({ data: sold.map((m) => ({ productId: m.productId, quantity: -m.quantity, reason: "RETURN" as const, orderId: v.id, note: "Huỷ đơn" })) });
    await tx.payment.updateMany({ where: { orderId: v.id, status: "PAID" }, data: { status: "REFUNDED" } });
    await tx.invoice.updateMany({ where: { orderId: v.id, status: "ISSUED" }, data: { status: "CANCELLED", cancelledAt: new Date() } });
  });
  revalidatePath("/admin", "layout");
}

export async function setRequestStatus(form: FormData) {
  await requireAdmin();
  const v = z.object({ id, status: z.enum(Object.keys(REQUEST_STATUS) as [keyof typeof REQUEST_STATUS]) }).parse(Object.fromEntries(form));
  await prisma.dealerRequest.update({ where: { id: v.id }, data: { status: v.status } });
  revalidatePath("/admin/dai-ly");
}
