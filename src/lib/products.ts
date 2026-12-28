import data from "@/content/products.json";

export type Line = "rua-chen" | "rua-thuc-pham";
export type Product = (typeof data)[number] & { line: Line };

export const products = data as Product[];
export const productImage = (p: Product) => `/img/tach/${p.line}-${p.n}.webp`;
export const productPage = (line: Line) => `/nuoc-${line}`;
export const orderField = (line: Line) => (line === "rua-chen" ? "sl1" : "sl2");
