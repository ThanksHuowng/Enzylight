import { notFound } from "next/navigation";
import { ReceiptText } from "lucide-react";
import { card, PageHeader } from "@/components/admin/ui";
import { PrintButton } from "@/components/admin/PrintButton";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/products";
import { when } from "../../../status";

export default async function Page({ params }: PageProps<"/admin/hoa-don/[id]">) {
  await requireAdmin();
  const id = Number((await params).id) || 0;
  const invoice = await prisma.invoice.findUnique({ where: { id }, include: { order: { include: { items: true } } } });
  if (!invoice) notFound();
  const { order } = invoice;

  return (
    <>
      <div className="print:hidden"><PageHeader icon={ReceiptText} title={invoice.number} back="/admin/hoa-don"><PrintButton /></PageHeader></div>
      <article className={`${card} overflow-x-auto p-6 print:overflow-visible print:border-0 print:p-0 print:shadow-none`}>
        <p className="font-bold">Công ty TNHH TMDV Quốc Tế Agriculture Hitech-USA</p>
        <p className="text-sm">239 Lê Lợi, Hoà Phú 3, xã An Châu, tỉnh An Giang · 0919.506.676</p>
        <h1 className="mt-4 text-2xl font-bold">Phiếu bán hàng {invoice.number}</h1>
        {invoice.status === "CANCELLED" && <p className="font-bold text-red-700">ĐÃ HUỶ</p>}
        <p>{when(invoice.issuedAt)} · đơn {order.code}</p>
        <p>Người mua: {invoice.buyerName}{order.shipPhone && ` · ${order.shipPhone}`}{invoice.buyerAddress && ` · ${invoice.buyerAddress}`}</p>
        <table className="mt-4 w-full border-collapse text-left">
          <thead><tr className="border-b border-gray-400"><th className="py-1">Sản phẩm</th><th className="text-right">SL</th><th className="text-right">Đơn giá</th><th className="text-right">Thành tiền</th></tr></thead>
          <tbody>
            {order.items.map((i) => (
              <tr key={i.id} className="border-b border-gray-200"><td className="py-1">{i.productName}</td><td className="text-right">{i.quantity}</td><td className="text-right">{formatPrice(i.unitPrice)}</td><td className="text-right">{formatPrice(i.lineTotal)}</td></tr>
            ))}
          </tbody>
        </table>
        {(order.shippingFee > 0 || order.discount > 0) && (
          <p className="mt-3 text-right">
            Tiền hàng: {formatPrice(order.subtotal)}
            {order.shippingFee > 0 && <><br />Phí giao: {formatPrice(order.shippingFee)}</>}
            {order.discount > 0 && <><br />Giảm giá: −{formatPrice(order.discount)}</>}
          </p>
        )}
        <p className="mt-3 text-right text-lg font-bold">Tổng cộng: {formatPrice(invoice.total)}</p>
        <p className="mt-6 text-sm text-gray-600">Phiếu bán hàng nội bộ, không phải hóa đơn điện tử theo quy định thuế.</p>
      </article>
    </>
  );
}
