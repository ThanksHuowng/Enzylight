import type { Metadata } from "next";
import { fontVars } from "@/lib/fonts";
import "./admin.css";

export const metadata: Metadata = { title: "Quản trị | Enzylight", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="vi" className={fontVars}>
      <body className="bg-[#f8f6ef] font-sans text-gray-900">{children}</body>
    </html>
  );
}
