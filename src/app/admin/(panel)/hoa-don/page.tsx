import { ReceiptText } from "lucide-react";
import { Badge, Empty, PageHeader, Table, td } from "@/components/admin/ui";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { when } from "../../status";

export default async function Page() {
  await requireAdmin();
  const invoices = await prisma.invoice.findMany({ include: { order: true }, orderBy: { issuedAt: "desc" }, take: 100 });
  return (
    <>
      <PageHeader icon={ReceiptText} title="Hóa đơn" hint={`${invoices.length} phiếu bán hàng nội bộ`} />
      {invoices.length === 0 ? <Empty icon={ReceiptText}>Chưa có hóa đơn. Vào Đơn hàng, bấm “Xuất hóa đơn” ở đơn đã có tiền.</Empty> : (
        <Table head={[["Số phiếu"], ["Người mua"], ["Ngày xuất"], ["Đơn hàng"], ["Tình trạng"], ["Tổng tiền", true]]}>
          {invoices.map((i) => (
            <tr key={i.id} className="hover:bg-green-50">
              <td className={td}><Link href={`/admin/hoa-don/${i.id}`} className="font-bold whitespace-nowrap text-green-800 underline">{i.number}</Link></td>
              <td className={td}>{i.buyerName}</td>
              <td className={`${td} whitespace-nowrap text-gray-500`}>{when(i.issuedAt)}</td>
              <td className={`${td} whitespace-nowrap text-gray-500`}>{i.order.code}</td>
              <td className={td}><Badge tone={i.status === "CANCELLED" ? "red" : "green"}>{i.status === "CANCELLED" ? "Đã huỷ" : "Đã xuất"}</Badge></td>
              <td className={`${td} text-right font-bold whitespace-nowrap`}>{formatPrice(i.total)}</td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
