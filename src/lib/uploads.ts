import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// đặt UPLOAD_DIR ra ngoài thư mục dự án trên máy chủ để ảnh không mất khi triển khai lại
export const uploadDir = () => path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR || "uploads");

const MAX = 4 * 1024 * 1024;
// nhận dạng theo nội dung file, không tin vào tên file
function extension(b: Buffer) {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "webp";
  return null;
}

/* Trả về đường dẫn ảnh mới, hoặc null nếu người dùng không chọn file */
export async function saveImage(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > MAX) throw new Error("Ảnh lớn hơn 4 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const ext = extension(data);
  if (!ext) throw new Error("Chỉ nhận ảnh JPG, PNG hoặc WebP.");
  const name = `${randomUUID()}.${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(path.join(uploadDir(), name), data);
  return `/uploads/${name}`;
}
