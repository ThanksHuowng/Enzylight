/* Các mảnh giao diện dùng chung cho mọi trang quản trị */
import Link from "next/link";
import { ArrowLeft, type LucideIcon } from "lucide-react";

export const card = "rounded-2xl border border-gray-200 bg-white shadow-sm";
export const input = "w-full min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 font-normal outline-none focus:border-green-700 focus:ring-3 focus:ring-green-700/15";
export const label = "grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-1.5 text-sm font-semibold text-gray-700";
export const primary = "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 font-semibold text-white hover:bg-green-900 disabled:cursor-default disabled:opacity-50";
export const secondary = "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 font-semibold text-gray-700 hover:border-green-700 hover:text-green-800";
export const th = "px-4 py-3 text-left text-xs font-bold tracking-wide text-gray-500 uppercase";
export const td = "px-4 py-3 align-middle";

export function PageHeader({ icon: Icon, title, hint, back, children }: { icon: LucideIcon; title: string; hint?: string; back?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-center gap-3">
      {back && <Link href={back} aria-label="Quay lại" className={secondary}><ArrowLeft className="size-5" aria-hidden /></Link>}
      <span className="grid size-11 place-items-center rounded-xl bg-green-100 text-green-800 print:hidden"><Icon className="size-6" aria-hidden /></span>
      <div className="min-w-0 flex-1">
        <h1 className="text-2xl font-bold">{title}</h1>
        {hint && <p className="text-sm text-gray-500">{hint}</p>}
      </div>
      {children}
    </header>
  );
}

const TONES = {
  green: "bg-green-100 text-green-800",
  blue: "bg-blue-100 text-blue-800",
  amber: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-700",
  gray: "bg-gray-100 text-gray-600",
};
export type Tone = keyof typeof TONES;

export function Badge({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${TONES[tone]}`}>{children}</span>;
}

export function Empty({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className={`${card} grid justify-items-center gap-3 px-6 py-12 text-center text-gray-500`}>
      <Icon className="size-10 text-gray-300" aria-hidden />
      <p>{children}</p>
    </div>
  );
}

/* Bảng cuộn ngang được trên màn hình hẹp */
export function Table({ head, children }: { head: [text: string, right?: boolean][]; children: React.ReactNode }) {
  return (
    <div className={`${card} overflow-x-auto`}>
      <table className="w-full border-collapse">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr>{head.map(([text, right]) => <th key={text} className={`${th} ${right ? "text-right" : ""}`}>{text}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100">{children}</tbody>
      </table>
    </div>
  );
}
