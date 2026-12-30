import { Handshake, Phone, Store } from "lucide-react";
import { StatusForm } from "@/components/admin/StatusForm";
import { Badge, card, Empty, PageHeader, type Tone } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { setRequestStatus } from "../../order-actions";
import { REQUEST_STATUS, when } from "../../status";

export default async function Page() {
  await requireAdmin();
  const requests = await prisma.dealerRequest.findMany({ include: { customer: true }, orderBy: { createdAt: "desc" }, take: 100 });
  const tone: Record<keyof typeof REQUEST_STATUS, Tone> = { NEW: "amber", CONTACTED: "blue", APPROVED: "green", REJECTED: "red" };
  return (
    <>
      <PageHeader icon={Handshake} title="Đăng ký đại lý" hint={`${requests.length} đăng ký`} />
      {requests.length === 0 && <Empty icon={Handshake}>Chưa có đăng ký nào.</Empty>}
      <ul className="grid gap-3">
        {requests.map((r) => (
          <li key={r.id} className={`${card} p-4`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <b>{r.customer.name}</b>
              <Badge tone={tone[r.status]}>{REQUEST_STATUS[r.status]}</Badge>
              <span className="text-sm text-gray-500">{when(r.createdAt)}</span>
              <div className="ml-auto"><StatusForm action={setRequestStatus} id={r.id} value={r.status} options={REQUEST_STATUS} /></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              <a className="inline-flex items-center gap-1.5 hover:underline" href={`tel:${r.customer.phone}`}><Phone className="size-4 text-gray-400" aria-hidden />{r.customer.phone}</a>
              <span className="inline-flex items-center gap-1.5"><Store className="size-4 text-gray-400" aria-hidden />{r.businessType}</span>
            </div>
            {r.note && <p className="mt-2 rounded-lg bg-gray-50 p-3 whitespace-pre-line text-gray-600">{r.note}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
