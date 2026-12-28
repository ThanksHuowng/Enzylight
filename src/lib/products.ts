export type Line = "rua-chen" | "rua-thuc-pham";
export type Product = {
  line: Line;
  n: number;
  name: string;
  alt: string;
  image: string;
  keywords: string;
  dishes: string[];
  price: number | null;
};

export const productPage = (line: Line) => `/nuoc-${line}`;
export const orderField = (line: Line) => (line === "rua-chen" ? "sl1" : "sl2");
export const formatPrice = (price: number) => `${price.toLocaleString("vi-VN")}đ`;
