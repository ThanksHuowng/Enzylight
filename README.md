# Enzylight

Website Enzylight viết bằng Next.js (App Router), TypeScript và next-intl.

## Chạy

Cần MySQL hoặc MariaDB. Chép `.env.example` thành `.env` và điền thông tin database.

```powershell
npm run db:start   # chạy database thử trên máy (XAMPP, cổng 3307), để cửa sổ này mở
```

Ở cửa sổ khác:

```powershell
npm install
npm run db:migrate   # tạo bảng
npm run db:seed      # nạp sản phẩm và bài viết ban đầu
npm run admin:create # tạo tài khoản quản trị
npm run dev          # http://localhost:3000, quản trị ở /admin
```

Khi đưa lên mạng, đặt `NEXT_PUBLIC_SITE_URL` là tên miền thật để ảnh chia sẻ mạng xã hội hiện đúng.

## Sửa ở đâu

| Cần sửa | File |
|---|---|
| Chữ tiếng Việt và tiếng Anh | `messages/vi.json`, `messages/en.json` |
| Đầu trang, menu / chân trang | `src/components/Header.tsx` / `Footer.tsx` |
| Mẫu chai, giá, ảnh | Trang quản trị `/admin` |
| Nội dung hai trang chi tiết | `src/content/detail.json` |
| Bài viết | Trang quản trị `/admin` |
| Giao diện | Class Tailwind ngay trong `src/components/` và `src/app/`; hiệu ứng và kiểu dùng chung ở `src/styles/` |

`src/content/products.json` và `articles.json` giờ chỉ dùng để nạp dữ liệu ban đầu.

Tiếng Việt ở `/`, tiếng Anh ở `/en`. Địa chỉ `.html` của bản cũ được chuyển hướng trong `next.config.ts`.

Form đặt hàng hiện chỉ soạn tin nhắn để khách tự gửi, chưa lưu đơn.
