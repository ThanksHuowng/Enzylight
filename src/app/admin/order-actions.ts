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
  await prisma.order.update({ where: { id: v.id }, data: { status: v.status } });
  revalidatePath("/admin/don-hang");
}

export async function setRequestStatus(form: FormData) {
  await requireAdmin();
  const v = z.object({ id, status: z.enum(Object.keys(REQUEST_STATUS) as [keyof typeof REQUEST_STATUS]) }).parse(Object.fromEntries(form));
  await prisma.dealerRequest.update({ where: { id: v.id }, data: { status: v.status } });
  revalidatePath("/admin/dai-ly");
}
