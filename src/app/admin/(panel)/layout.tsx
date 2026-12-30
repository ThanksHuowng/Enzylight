import Link from "next/link";
import { SignOut } from "@/components/admin/SignOut";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <nav className="flex gap-6 bg-green-900 px-6 py-4 font-bold text-white">
        <Link href="/admin/don-hang">Đơn hàng</Link>
        <Link href="/admin/dai-ly">Đại lý</Link>
        <Link href="/admin/san-pham">Sản phẩm</Link>
        <Link href="/admin/bai-viet">Bài viết</Link>
        <a href="/" target="_blank">Xem website</a>
        <SignOut />
      </nav>
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </>
  );
}
