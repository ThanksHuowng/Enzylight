import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { normalizePhone } from "@/lib/phone";

export default async function Page({ searchParams }: PageProps<"/admin/khach-hang">) {
  await requireAdmin();
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const digits = normalizePhone(query);
  const [customers, spent] = await Promise.all([
    prisma.customer.findMany({
      where: query ? { OR: [{ name: { contains: query } }, ...(digits ? [{ phone: { contains: digits } }] : [])] } : {},
      include: { _count: { select: { orders: true } } },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.order.groupBy({ by: ["customerId"], where: { status: "COMPLETED" }, _sum: { total: true } }),
  ]);
  const total = new Map(spent.map((s) => [s.customerId, s._sum.total ?? 0]));

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Khách hàng</h1>
      <form className="mb-4 flex gap-2">
        <input name="q" defaultValue={query} placeholder="Tên hoặc số điện thoại" aria-label="Tìm khách" className="w-72 rounded-lg border border-gray-400 bg-white px-3 py-2" />
        <button type="submit" className="rounded-full border border-green-800 px-4 font-semibold text-green-800">Tìm</button>
      </form>
      {customers.length === 0 && <p>Không có khách nào.</p>}
      <ul className="grid gap-3">
        {customers.map((c) => (
          <li key={c.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <p><b>{c.name}</b> · <a className="underline" href={`tel:${c.phone}`}>{c.phone}</a>{c.type === "DEALER" && " · đại lý"}</p>
            {(c.address || c.province || c.email) && <p className="text-gray-600">{[c.address, c.province, c.email].filter(Boolean).join(" · ")}</p>}
            <p className="text-sm text-gray-500">{c._count.orders} đơn · đã mua {formatPrice(total.get(c.id) ?? 0)}</p>
          </li>
        ))}
      </ul>
      {customers.length === 100 && <p className="mt-3 text-sm text-gray-500">Chỉ hiện 100 khách mới nhất, dùng ô tìm để thấy khách cũ hơn.</p>}
    </>
  );
}
