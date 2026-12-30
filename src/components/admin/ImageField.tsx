"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus, ImageUp, Images, X } from "lucide-react";

/* Ô chọn ảnh: nút màu xanh có icon, xem trước ảnh vừa chọn */
export function Image({ current }: { current?: string }) {
  const [file, setFile] = useState<{ name: string; url: string } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const Icon = current ? ImageUp : ImagePlus;

  // giải phóng ảnh xem trước khi đổi hoặc rời trang
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url); }, [file]);

  return (
    <div className="grid min-w-0 gap-2">
      <p className="flex items-center gap-2 font-semibold"><Images className="size-4 shrink-0 text-green-700" aria-hidden />Ảnh sản phẩm</p>
      <div className="flex min-w-0 flex-wrap items-center gap-4 rounded-xl border-2 border-dashed border-green-200 bg-green-50 p-4">
        {(file || current) && <img src={file?.url ?? current} alt={file ? "Ảnh vừa chọn" : "Ảnh hiện tại"} className="h-32 w-24 rounded-lg border border-gray-200 bg-white object-contain" />}
        <div className="grid min-w-0 justify-items-start gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 font-semibold text-white hover:bg-green-800 has-focus-visible:ring-3 has-focus-visible:ring-green-700/30">
            <Icon className="size-5" aria-hidden />{current || file ? "Đổi ảnh" : "Chọn ảnh"}
            {/* ô file ẩn đi nhưng vẫn chọn được bằng bàn phím */}
            <input ref={input} type="file" name="file" accept="image/jpeg,image/png,image/webp" className="sr-only"
              onChange={(e) => { const f = e.target.files?.[0]; setFile(f ? { name: f.name, url: URL.createObjectURL(f) } : null); }} />
          </label>
          {file && (
            <p className="flex max-w-full items-center gap-2 text-sm">
              <span className="truncate">{file.name}</span>
              <button type="button" aria-label="Bỏ ảnh vừa chọn" onClick={() => { if (input.current) input.current.value = ""; setFile(null); }} className="cursor-pointer rounded p-1 text-red-700 hover:bg-red-100"><X className="size-4" /></button>
            </p>
          )}
          <p className="text-sm text-gray-500">JPG, PNG hoặc WebP, dưới 4 MB</p>
        </div>
      </div>
    </div>
  );
}
