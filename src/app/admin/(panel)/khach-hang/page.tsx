import { Search, Users } from "lucide-react";
import { Badge, Empty, input, PageHeader, secondary, Table, td } from "@/components/admin/ui";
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
      <PageHeader icon={Users} title="Khách hàng" hint={query ? `${customers.length} kết quả cho “${query}”` : `${customers.length} khách`}>
        <form className="flex w-full gap-2 sm:w-auto">
          <input name="q" defaultValue={query} placeholder="Tên hoặc số điện thoại" aria-label="Tìm khách" className={`${input} sm:w-64`} />
          <button type="submit" className={secondary}><Search className="size-4" aria-hidden />Tìm</button>
        </form>
      </PageHeader>
      {customers.length === 0 ? <Empty icon={Users}>Không có khách nào.</Empty> : (
        <Table head={[["Khách"], ["Số điện thoại"], ["Địa chỉ"], ["Số đơn", true], ["Đã mua", true]]}>
          {customers.map((c) => (
            <tr key={c.id} className="hover:bg-green-50">
              <td className={td}><b className="mr-2">{c.name}</b>{c.type === "DEALER" && <Badge tone="blue">Đại lý</Badge>}</td>
              <td className={`${td} whitespace-nowrap`}><a className="hover:underline" href={`tel:${c.phone}`}>{c.phone}</a></td>
              <td className={`${td} text-gray-600`}>{[c.address, c.province, c.email].filter(Boolean).join(" · ") || "—"}</td>
              <td className={`${td} text-right`}>{c._count.orders}</td>
              <td className={`${td} text-right font-bold whitespace-nowrap`}>{formatPrice(total.get(c.id) ?? 0)}</td>
            </tr>
          ))}
        </Table>
      )}
      {customers.length === 100 && <p className="mt-3 text-sm text-gray-500">Chỉ hiện 100 khách mới nhất, dùng ô tìm để thấy khách cũ hơn.</p>}
    </>
  );
}
