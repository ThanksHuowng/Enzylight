import { Check } from "lucide-react";
import { input, secondary } from "./ui";

export function StatusForm({ action, id, value, options }: { action: (form: FormData) => Promise<void>; id: number; value: string; options: Record<string, string> }) {
  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      {/* key đổi thì ô chọn nhận lại đúng trạng thái vừa lưu */}
      <select key={value} name="status" defaultValue={value} aria-label="Trạng thái" className={`${input} w-auto py-1.5`}>
        {Object.entries(options).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
      </select>
      <button type="submit" className={`${secondary} py-1.5`}><Check className="size-4" aria-hidden />Lưu</button>
    </form>
  );
}
