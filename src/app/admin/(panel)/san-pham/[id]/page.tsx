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
      <h1 className="mb-4 text-2xl font-bold">{product ? "Sửa mẫu chai" : "Thêm mẫu chai"}</h1>
      <ProductForm key={product?.id ?? "moi"} product={product} />
    </>
  );
}
