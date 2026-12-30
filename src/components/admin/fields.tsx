const box = "w-full rounded-lg border border-gray-400 bg-white px-3 py-2";

export function Field({ label, name, value, rows, ...rest }: { label: string; name: string; value?: string | number; rows?: number; type?: string; required?: boolean; inputMode?: "numeric" }) {
  return (
    <label className="grid gap-1 font-semibold">
      {label}
      {rows
        ? <textarea className={`${box} font-normal`} name={name} rows={rows} defaultValue={value} required={rest.required} />
        : <input className={`${box} font-normal`} name={name} defaultValue={value} {...rest} />}
    </label>
  );
}

export function Check({ label, name, checked }: { label: string; name: string; checked: boolean }) {
  return <label className="flex items-center gap-2"><input type="checkbox" name={name} defaultChecked={checked} />{label}</label>;
}

export function Image({ current }: { current?: string }) {
  return (
    <div className="flex min-w-0 flex-wrap items-end gap-4">
      {current && <img src={current} alt="Ảnh hiện tại" className="h-32 rounded-lg border border-gray-300 object-contain" />}
      <label className="grid w-full max-w-sm grid-cols-[minmax(0,1fr)] gap-1 font-semibold">{current ? "Đổi ảnh" : "Ảnh"} (JPG, PNG, WebP, dưới 4 MB)<input type="file" name="file" accept="image/jpeg,image/png,image/webp" className="w-full min-w-0 font-normal" /></label>
    </div>
  );
}
