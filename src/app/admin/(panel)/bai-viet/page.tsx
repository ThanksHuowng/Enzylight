import { Newspaper, PenLine } from "lucide-react";
import { Badge, card, Empty, PageHeader, primary } from "@/components/admin/ui";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function Page() {
  await requireAdmin();
  const articles = await prisma.article.findMany({ orderBy: [{ position: "asc" }, { id: "asc" }] });
  return (
    <>
      <PageHeader icon={Newspaper} title="Bài viết" hint={`${articles.length} bài`}>
        <Link href="/admin/bai-viet/moi" className={primary}><PenLine className="size-5" aria-hidden />Viết bài mới</Link>
      </PageHeader>
      {articles.length === 0 && <Empty icon={Newspaper}>Chưa có bài nào.</Empty>}
      <ul className="grid gap-3">
        {articles.map((a) => (
          <li key={a.id}>
            <Link href={`/admin/bai-viet/${a.id}`} className={`${card} flex items-center gap-4 p-3 hover:border-green-700`}>
              <img src={a.image} alt="" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0 flex-1">
                <b className="block">{a.titleVi}</b>
                <span className="line-clamp-2 text-sm text-gray-500">{a.summaryVi}</span>
              </span>
              <Badge tone={a.published ? "green" : "red"}>{a.published ? "Đang hiện" : "Đang ẩn"}</Badge>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
