# Theo dõi công việc

Cập nhật lần cuối: 30/12/2026.

Ký hiệu: ✅ xong · ⬜ chưa làm

## Đã xong

| Việc | Nội dung | Đã kiểm tra | Trạng thái |
|---|---|---|---|
| Dọn file cũ | Xoá `js/app.js`, `css/style.css` không còn dùng | Không trang nào tham chiếu | ✅ đã vào `main` |
| Đợt 1: chuyển giao diện | Web HTML sang Next.js, giữ giao diện | Build được; nội dung khớp bản cũ | ✅ đã vào `main` |
| Đợt 2: database và quản trị | Sản phẩm, bài viết trong database; trang `/admin`; đăng nhập | Chặn người chưa đăng nhập; thử thêm mẫu chai | ✅ đã vào `main` |
| Giao diện bằng Tailwind | Viết lại CSS của các trang công khai | So trước và sau trên máy tính và điện thoại | ✅ đã vào `main` |
| Database bán hàng | Bảng khách hàng, đăng ký đại lý, đơn hàng, chi tiết đơn, thanh toán, hóa đơn | Thử ghi một đơn đầy đủ rồi huỷ; chặn số lượng 0, tổng sai, trùng số điện thoại, xoá khách đang có đơn | ✅ chỉ ở máy (nhánh `feat/sales-database`, chưa commit) |
| Lưu đơn từ web | Form mua lẻ và đăng ký đại lý ghi vào database; trang `/admin/don-hang` (thống kê 30 ngày, đổi trạng thái) và `/admin/dai-ly` | Gửi thử hai form, đăng nhập xem và đổi trạng thái, rồi xoá dữ liệu thử | ✅ chỉ ở máy (nhánh `feat/sales-database`, chưa commit) |
| Database: bán trực tiếp và tồn kho | Đơn tại quầy được để trống khách, địa chỉ; thêm thanh toán tiền mặt; bảng sổ kho | Thử ghi rồi huỷ: bán tại quầy, tính tồn, chặn đơn web thiếu địa chỉ | ✅ chỉ ở máy (chưa commit) |

## Còn lại

### Bán hàng
- ⬜ Trang quản trị: danh sách khách hàng, hóa đơn, báo giá cho đơn
- ⬜ Bán tại quầy (database đã sẵn, cần làm màn hình)
- ⬜ Nhập giá bán từng sản phẩm (cần công ty cung cấp)
- ⬜ Giỏ hàng
- ⬜ VietQR và cổng thanh toán
- ⬜ Màn hình nhập kho, xem tồn (database đã có bảng)

### Quản trị, phần để sau
- ⬜ Sửa chữ các trang trong quản trị
- ⬜ Xoá hẳn sản phẩm, bài viết (hiện mới ẩn được)
- ⬜ Dùng shadcn/ui

### Đưa lên mạng
Hosting: Hostinger Business. Tên miền `suckhoemoinguoi.com` đang chạy WordPress.
- ⬜ Đưa bản thử lên tên miền phụ
- ⬜ Sao lưu WordPress, chuyển hướng địa chỉ cũ, bổ sung trang còn thiếu
- ⬜ Kiểm tra thủ tục thông báo website bán hàng với Bộ Công Thương
- ⬜ Chuyển tên miền chính
