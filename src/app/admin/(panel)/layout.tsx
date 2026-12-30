import Link from "next/link";
import { SignOut } from "@/components/admin/SignOut";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <nav className="flex flex-wrap gap-x-6 gap-y-2 print:hidden bg-green-900 px-6 py-4 font-bold text-white">
        <Link href="/admin/ban-hang">Bán hàng</Link>
        <Link href="/admin/don-hang">Đơn hàng</Link>
        <Link href="/admin/hoa-don">Hóa đơn</Link>
        <Link href="/admin/khach-hang">Khách</Link>
        <Link href="/admin/kho">Kho</Link>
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
