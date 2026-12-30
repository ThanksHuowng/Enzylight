/* Bộ lọc dùng chung: giá trị nằm trên địa chỉ nên tải lại vẫn giữ nguyên */
import Link from "next/link";
import { Search, X } from "lucide-react";
import { input, secondary } from "./ui";

export type Filters = Record<string, string>;

export function filterUrl(path: string, filters: Filters, change: Filters = {}) {
  const query = new URLSearchParams(Object.entries({ ...filters, ...change }).filter(([, v]) => v)).toString();
  return query ? `${path}?${query}` : path;
}

/* Chỉ nhận giá trị nằm trong danh sách cho phép */
export function readChoice(value: string | string[] | undefined, allowed: object) {
  return typeof value === "string" && Object.hasOwn(allowed, value) ? value : "";
}

export function readText(value: string | string[] | undefined) {
  return typeof value === "string" ? value.trim().slice(0, 100) : "";
}

// bỏ dấu để gõ "rua chen" cũng ra "rửa chén"
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
export const matches = (text: string, query: string) => plain(query).split(/\s+/).every((word) => plain(text).includes(word));

export function Chips({ title, name, options, path, filters }: { title: string; name: string; options: Record<string, string>; path: string; filters: Filters }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-sm font-semibold text-gray-500">{title}</span>
      {[["", "Tất cả"], ...Object.entries(options)].map(([value, text]) => {
        const active = (filters[name] ?? "") === value;
        return (
          <Link key={value} href={filterUrl(path, filters, { [name]: value })} scroll={false} aria-current={active ? "true" : undefined}
            className={`rounded-full border px-3 py-1 text-sm font-semibold ${active ? "border-green-800 bg-green-800 text-white" : "border-gray-300 bg-white text-gray-700 hover:border-green-700"}`}>{text}</Link>
        );
      })}
    </div>
  );
}

/* Ô tìm, giữ các bộ lọc khác khi bấm Tìm. keep: khoá không tính là "đang lọc" */
export function SearchBox({ path, filters, label, clear }: { path: string; filters: Filters; label: string; clear: string | null }) {
  return (
    <form action={path} className="flex flex-wrap gap-2">
      {Object.entries(filters).map(([k, v]) => k !== "q" && v && <input key={k} type="hidden" name={k} value={v} />)}
      <input key={filters.q} name="q" defaultValue={filters.q} placeholder={label} aria-label={label} className={`${input} max-w-sm flex-1`} />
      <button type="submit" className={secondary}><Search className="size-4" aria-hidden />Tìm</button>
      {clear !== null && <Link href={clear} scroll={false} className={secondary}><X className="size-4" aria-hidden />Bỏ lọc</Link>}
    </form>
  );
}
