export function StatusForm({ action, id, value, options }: { action: (form: FormData) => Promise<void>; id: number; value: string; options: Record<string, string> }) {
  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      {/* key đổi thì ô chọn nhận lại đúng trạng thái vừa lưu */}
      <select key={value} name="status" defaultValue={value} aria-label="Trạng thái" className="rounded-lg border border-gray-400 bg-white px-2 py-1">
        {Object.entries(options).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
      </select>
      <button type="submit" className="rounded-full border border-green-800 px-3 py-1 font-semibold text-green-800">Lưu</button>
    </form>
  );
}
