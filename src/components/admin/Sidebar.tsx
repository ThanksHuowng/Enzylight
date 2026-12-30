"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createAuthClient } from "better-auth/react";
import { ExternalLink, Handshake, Leaf, LogOut, Menu, Newspaper, Package, ReceiptText, ShoppingBag, ShoppingCart, Users, Warehouse, X, type LucideIcon } from "lucide-react";

const GROUPS: { title: string; items: [href: string, label: string, icon: LucideIcon][] }[] = [
  { title: "Bán hàng", items: [["/admin/ban-hang", "Bán tại quầy", ShoppingCart], ["/admin/don-hang", "Đơn hàng", ShoppingBag], ["/admin/hoa-don", "Hóa đơn", ReceiptText], ["/admin/khach-hang", "Khách hàng", Users], ["/admin/dai-ly", "Đại lý", Handshake]] },
  { title: "Hàng hóa", items: [["/admin/san-pham", "Sản phẩm", Package], ["/admin/kho", "Kho", Warehouse]] },
  { title: "Nội dung", items: [["/admin/bai-viet", "Bài viết", Newspaper]] },
];

const row = "flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-green-50 hover:bg-white/10";

/* Thanh bên của khu quản trị. Màn hình hẹp thì gập lại, mở bằng nút ☰ */
export function Sidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  async function signOut() {
    await createAuthClient().signOut();
    location.assign("/admin/login");
  }

  return (
    <div className="print:hidden">
      <div className="sticky top-0 z-20 flex items-center gap-3 bg-green-900 px-4 py-3 text-white lg:hidden">
        <button type="button" aria-label="Mở menu" aria-expanded={open} aria-controls="menu-quan-tri" onClick={() => setOpen(true)} className="rounded-lg p-1.5 hover:bg-white/10"><Menu className="size-6" /></button>
        <b>Enzylight · Quản trị</b>
      </div>
      {open && <button type="button" aria-label="Đóng menu" onClick={close} className="fixed inset-0 z-30 bg-black/40 lg:hidden" />}
      <aside id="menu-quan-tri" className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col overflow-y-auto bg-green-900 text-white transition-[translate,visibility] duration-200 lg:visible lg:translate-x-0 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <b className="flex items-center gap-2 text-lg"><Leaf className="size-6 text-lime-300" aria-hidden />Enzylight</b>
          <button type="button" aria-label="Đóng menu" onClick={close} className="rounded-lg p-1 hover:bg-white/10 lg:hidden"><X className="size-5" /></button>
        </div>
        <nav aria-label="Menu quản trị" className="flex-1 px-3">
          {GROUPS.map((g) => (
            <div key={g.title} className="mt-4">
              <p className="px-3 pb-1 text-xs font-bold tracking-wide text-green-300 uppercase">{g.title}</p>
              {g.items.map(([href, label, Icon]) => {
                const active = pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <Link key={href} href={href} onClick={close} aria-current={active ? "page" : undefined} className={`${row} aria-[current]:bg-white aria-[current]:font-bold aria-[current]:text-green-900`}>
                    <Icon className="size-5 shrink-0" aria-hidden />{label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t border-white/15 p-3">
          <p className="truncate px-3 pb-1 text-sm text-green-300" title={email}>{email}</p>
          <a href="/" target="_blank" className={row}><ExternalLink className="size-5" aria-hidden />Xem website</a>
          <button type="button" onClick={signOut} className={`${row} w-full cursor-pointer`}><LogOut className="size-5" aria-hidden />Đăng xuất</button>
        </div>
      </aside>
    </div>
  );
}
