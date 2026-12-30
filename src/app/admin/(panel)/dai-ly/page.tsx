import { StatusForm } from "@/components/admin/StatusForm";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { setRequestStatus } from "../../order-actions";
import { REQUEST_STATUS, when } from "../../status";

export default async function Page() {
  await requireAdmin();
  const requests = await prisma.dealerRequest.findMany({ include: { customer: true }, orderBy: { createdAt: "desc" }, take: 100 });
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Đăng ký đại lý ({requests.length})</h1>
      {requests.length === 0 && <p>Chưa có đăng ký nào.</p>}
      <ul className="grid gap-3">
        {requests.map((r) => (
          <li key={r.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><b>{r.customer.name}</b> · <a className="underline" href={`tel:${r.customer.phone}`}>{r.customer.phone}</a> <span className="text-sm text-gray-500">{when(r.createdAt)}</span></div>
              <StatusForm action={setRequestStatus} id={r.id} value={r.status} options={REQUEST_STATUS} />
            </div>
            <p className="mt-2">{r.businessType}</p>
            {r.note && <p className="whitespace-pre-line text-gray-600">{r.note}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
