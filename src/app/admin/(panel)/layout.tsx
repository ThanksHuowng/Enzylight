import { Sidebar } from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  return (
    <>
      <Sidebar email={session.user.email} />
      <div className="lg:pl-60 print:pl-0">
        <main className="mx-auto max-w-5xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </>
  );
}
