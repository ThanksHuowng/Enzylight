import { Package } from "lucide-react";
import { card, PageHeader } from "@/components/admin/ui";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function Page({ params }: PageProps<"/admin/san-pham/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const product = id === "moi" ? undefined : await prisma.product.findUnique({ where: { id: Number(id) || 0 } });
  if (product === null) notFound();
  return (
    <>
      <PageHeader icon={Package} title={product ? "Sửa mẫu chai" : "Thêm mẫu chai"} back="/admin/san-pham" />
      <div className={`${card} p-5`}><ProductForm key={product?.id ?? "moi"} product={product} /></div>
    </>
  );
}
