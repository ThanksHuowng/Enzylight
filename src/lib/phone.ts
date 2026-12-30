/* Chỉ giữ chữ số, đổi đầu +84 về 0, để một số điện thoại luôn lưu một kiểu */
export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.startsWith("84") && digits.length >= 11 ? `0${digits.slice(2)}` : digits;
}
