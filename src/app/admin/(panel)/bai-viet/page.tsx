import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export default async function Page() {
  await requireAdmin();
  const articles = await prisma.article.findMany({ orderBy: [{ position: "asc" }, { id: "asc" }] });
  return (
    <>
      <div className="mb-4 flex items-center justify-between"><h1 className="text-2xl font-bold">Bài viết ({articles.length})</h1><Link href="/admin/bai-viet/moi" className="rounded-full bg-green-800 px-5 py-2 font-bold text-white">Viết bài mới</Link></div>
      <ul className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {articles.map((a) => (
          <li key={a.id}><Link href={`/admin/bai-viet/${a.id}`} className="block p-4 hover:bg-green-50">{a.titleVi}<small className="block text-gray-500">/bai-viet/{a.slug}{!a.published && " · đang ẩn"}</small></Link></li>
        ))}
      </ul>
    </>
  );
}
