"use client";

export function PrintButton() {
  return <button type="button" onClick={() => print()} className="rounded-full bg-green-800 px-6 py-2.5 font-bold text-white print:hidden">In phiếu</button>;
}
