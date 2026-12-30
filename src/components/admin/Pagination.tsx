/* Phân trang dùng ?trang= và ?hien= trên địa chỉ, nên tải lại hay gửi link vẫn giữ đúng trang */
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { filterUrl, type Filters } from "./filters";
import { secondary } from "./ui";

export const PAGE_SIZES = [6, 12, 18, 24];
export const DEFAULT_SIZE = 12;

/* Đọc tham số từ địa chỉ, giá trị lạ thì đưa về giá trị hợp lệ */
export function readPage(params: { trang?: string | string[]; hien?: string | string[] }, total: number) {
  const size = PAGE_SIZES.includes(Number(params.hien)) ? Number(params.hien) : DEFAULT_SIZE;
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(params.trang)) || 1));
  return { page, pages, size, skip: (page - 1) * size };
}

export function Pagination({ path, page, pages, size, total, unit, filters = {} }: { path: string; page: number; pages: number; size: number; total: number; unit: string; filters?: Filters }) {
  // giữ nguyên bộ lọc khi chuyển trang
  const href = (p: number, s = size) => filterUrl(path, filters, { trang: String(p), hien: String(s) });
  const off = `${secondary} pointer-events-none opacity-40`;
  const on = "border-green-800! bg-green-800! text-white!";

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-gray-500">{total === 0 ? `0 ${unit}` : `${(page - 1) * size + 1}–${Math.min(total, page * size)} trong ${total} ${unit}`}</p>
      <nav aria-label="Phân trang" className="flex flex-wrap items-center gap-1.5">
        <Link href={href(page - 1)} aria-label="Trang trước" aria-disabled={page === 1} tabIndex={page === 1 ? -1 : undefined} className={page === 1 ? off : secondary}><ChevronLeft className="size-5" aria-hidden /></Link>
        {Array.from({ length: pages }, (_, i) => i + 1)
          // nhiều trang thì chỉ hiện trang đầu, cuối và quanh trang đang xem
          .filter((p) => p === 1 || p === pages || Math.abs(p - page) <= 1)
          .map((p, i, shown) => (
            <span key={p} className="flex items-center gap-1.5">
              {i > 0 && p - shown[i - 1] > 1 && <span className="text-gray-400">…</span>}
              <Link href={href(p)} aria-current={p === page ? "page" : undefined} className={`${secondary} min-w-11 ${p === page ? on : ""}`}>{p}</Link>
            </span>
          ))}
        <Link href={href(page + 1)} aria-label="Trang sau" aria-disabled={page === pages} tabIndex={page === pages ? -1 : undefined} className={page === pages ? off : secondary}><ChevronRight className="size-5" aria-hidden /></Link>
      </nav>
      <div className="flex items-center gap-1.5 text-sm">
        <span className="text-gray-500">Mỗi trang</span>
        {PAGE_SIZES.map((s) => (
          <Link key={s} href={href(1, s)} aria-current={s === size ? "true" : undefined} className={`${secondary} min-w-11 ${s === size ? on : ""}`}>{s}</Link>
        ))}
      </div>
    </div>
  );
}
