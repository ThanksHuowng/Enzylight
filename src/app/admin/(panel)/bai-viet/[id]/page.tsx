import { Newspaper } from "lucide-react";
import { card, PageHeader } from "@/components/admin/ui";
import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function Page({ params }: PageProps<"/admin/bai-viet/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const article = id === "moi" ? undefined : await prisma.article.findUnique({ where: { id: Number(id) || 0 } });
  if (article === null) notFound();
  return (
    <>
      <PageHeader icon={Newspaper} title={article ? "Sửa bài viết" : "Bài viết mới"} back="/admin/bai-viet" />
      <div className={`${card} p-5`}><ArticleForm key={article?.id ?? "moi"} article={article} /></div>
    </>
  );
}
