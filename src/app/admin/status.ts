export const ORDER_STATUS = { NEW: "Mới", CONFIRMED: "Đã xác nhận", SHIPPING: "Đang giao", COMPLETED: "Hoàn tất", CANCELLED: "Đã huỷ" } as const;
export const REQUEST_STATUS = { NEW: "Mới", CONTACTED: "Đã liên hệ", APPROVED: "Đã duyệt", REJECTED: "Từ chối" } as const;
export const when = (d: Date) => d.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" });
export const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);
