"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import type { State } from "@/app/admin/actions";

type Props = { action: (state: State, form: FormData) => Promise<State>; children: React.ReactNode; submitLabel?: string; resetOnSuccess?: boolean };

export function SaveForm({ action, children, submitLabel = "Lưu", resetOnSuccess = false }: Props) {
  const [state, run, pending] = useActionState(action, null);
  const form = useRef<HTMLFormElement>(null);
  // xoá trắng sau khi ghi xong để không bấm nhầm thành hai lần
  useEffect(() => { if (resetOnSuccess && state?.ok) form.current?.reset(); }, [state, resetOnSuccess]);
  return (
    <form
      ref={form}
      className="grid max-w-3xl grid-cols-[minmax(0,1fr)] gap-4"
      // gọi tay để React không xoá trắng form sau khi lưu, nhất là khi báo lỗi
      onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => run(data)); }}
    >
      {children}
      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="rounded-full bg-green-800 px-6 py-2.5 font-bold text-white disabled:opacity-50">{pending ? "Đang lưu..." : submitLabel}</button>
        {state && <p role="status" className={state.ok ? "text-green-800" : "text-red-700"}>{state.message}</p>}
      </div>
    </form>
  );
}
