import type { LucideIcon } from "lucide-react";
import { input as box } from "./ui";

export function Field({ label, icon: Icon, name, value, rows, ...rest }: { label: string; icon?: LucideIcon; name: string; value?: string | number; rows?: number; type?: string; required?: boolean; inputMode?: "numeric" }) {
  return (
    <label className="grid gap-1 font-semibold">
      <span className="flex items-center gap-2">{Icon && <Icon className="size-4 shrink-0 text-green-700" aria-hidden />}{label}</span>
      {rows
        ? <textarea className={`${box} font-normal`} name={name} rows={rows} defaultValue={value} required={rest.required} />
        : <input className={`${box} font-normal`} name={name} defaultValue={value} {...rest} />}
    </label>
  );
}

export function Check({ label, icon: Icon, name, checked }: { label: string; icon?: LucideIcon; name: string; checked: boolean }) {
  return <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" className="size-4 accent-green-700" name={name} defaultChecked={checked} />{Icon && <Icon className="size-4 text-green-700" aria-hidden />}{label}</label>;
}
