# Enzylight

Website Enzylight viết bằng Next.js (App Router), TypeScript và next-intl.

## Chạy

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

Khi đưa lên mạng, đặt `NEXT_PUBLIC_SITE_URL` là tên miền thật để ảnh chia sẻ mạng xã hội hiện đúng.

## Sửa ở đâu

| Cần sửa | File |
|---|---|
| Chữ tiếng Việt và tiếng Anh | `messages/vi.json`, `messages/en.json` |
| Đầu trang, menu / chân trang | `src/components/Header.tsx` / `Footer.tsx` |
| Mẫu chai | `src/content/products.json` |
| Nội dung hai trang chi tiết | `src/content/detail.json` |
| Bài viết | `src/content/articles.json` |
| Giao diện | `src/styles/` |

Tiếng Việt ở `/`, tiếng Anh ở `/en`. Địa chỉ `.html` của bản cũ được chuyển hướng trong `next.config.ts`.

Form đặt hàng hiện chỉ soạn tin nhắn để khách tự gửi, chưa lưu đơn.
