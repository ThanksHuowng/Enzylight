import { Package, Plus } from "lucide-react";
import { Pagination, readPage } from "@/components/admin/Pagination";
import { Chips, matches, readChoice, readText, SearchBox } from "@/components/admin/filters";
import { Badge, card, Empty, PageHeader, primary } from "@/components/admin/ui";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";

const PATH = "/admin/san-pham";
const LINE = { "rua-chen": "Rửa chén", "rua-thuc-pham": "Rửa thực phẩm" };
const DISH = { dish: "Chén đĩa", veg: "Rau củ", meat: "Thịt cá" };
const SHOWN = { hien: "Đang hiện", an: "Đang ẩn" };
const PRICE = { co: "Đã có giá", chua: "Chưa có giá" };

export default async function Page({ searchParams }: PageProps<"/admin/san-pham">) {
  await requireAdmin();
  const params = await searchParams;
  const filters = { q: readText(params.q), dong: readChoice(params.dong, LINE), mon: readChoice(params.mon, DISH), hienthi: readChoice(params.hienthi, SHOWN), gia: readChoice(params.gia, PRICE) };
  // chỉ có vài chục mẫu chai nên lọc ngay trên máy chủ sau khi đọc hết
  const all = await prisma.product.findMany({ orderBy: [{ line: "asc" }, { number: "asc" }] });
  const found = all.filter((p) =>
    (!filters.dong || p.line === filters.dong) &&
    (!filters.mon || p.dishes.split(",").includes(filters.mon)) &&
    (!filters.hienthi || p.published === (filters.hienthi === "hien")) &&
    (!filters.gia || (p.price !== null) === (filters.gia === "co")) &&
    matches(`Nước ${LINE[p.line as keyof typeof LINE]} ${p.nameVi} ${p.nameEn} ${p.keywords} mẫu ${p.number}`, filters.q));
  const total = found.length;
  const { page, pages, size, skip } = readPage(params, total);
  const products = found.slice(skip, skip + size);
  const filtered = Object.values(filters).some(Boolean);
  return (
    <>
      <PageHeader icon={Package} title="Sản phẩm" hint={`${all.length} mẫu chai, bấm vào để sửa`}>
        <Link href="/admin/san-pham/moi" className={primary}><Plus className="size-5" aria-hidden />Thêm mẫu chai</Link>
      </PageHeader>
      <div className={`${card} mb-4 grid gap-3 p-4`}>
        <SearchBox path={PATH} filters={filters} label="Tìm theo tên, từ khoá hoặc mẫu" clear={filtered ? PATH : null} />
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Chips title="Loại" name="dong" options={LINE} path={PATH} filters={filters} />
          <Chips title="Rửa" name="mon" options={DISH} path={PATH} filters={filters} />
          <Chips title="Hiển thị" name="hienthi" options={SHOWN} path={PATH} filters={filters} />
          <Chips title="Giá" name="gia" options={PRICE} path={PATH} filters={filters} />
        </div>
      </div>
      {products.length === 0 && <Empty icon={Package}>Không có mẫu nào khớp bộ lọc.</Empty>}
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {products.map((p) => (
          <li key={p.id} className="min-w-0">
            <Link href={`/admin/san-pham/${p.id}`} className={`${card} flex h-full flex-col gap-2 p-3 hover:border-green-700`}>
              <img src={p.image} alt="" className="aspect-[3/4] w-full rounded-xl bg-green-50 object-contain" />
              <span className="flex flex-wrap gap-1.5">
                <Badge tone={p.line === "rua-chen" ? "amber" : "green"}>{p.line === "rua-chen" ? "Rửa chén" : "Rửa thực phẩm"}</Badge>
                {!p.published && <Badge tone="red">Đang ẩn</Badge>}
              </span>
              <span className="leading-snug font-semibold">{p.nameVi}</span>
              <span className="mt-auto flex justify-between gap-2 text-sm text-gray-500"><span>Mẫu {p.number}</span><b className={p.price === null ? "font-normal" : "text-green-800"}>{p.price === null ? "Chưa có giá" : formatPrice(p.price)}</b></span>
            </Link>
          </li>
        ))}
      </ul>
      <Pagination path="/admin/san-pham" page={page} pages={pages} size={size} total={total} unit="mẫu chai" filters={filters} />
    </>
  );
}
