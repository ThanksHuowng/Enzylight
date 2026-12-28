import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = { title: "Quản trị | Enzylight", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="vi">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
