import type { Line } from "@/lib/products";

export type LineInfo = { line: Line; image: string; alt: string; name: string; text: string; points: string[]; more: string };

/* Danh sách loại sản phẩm cho trang chủ và trang Tất cả sản phẩm, chữ là khoá trong messages/*.json.
   Thêm loại mới thì thêm một mục ở đây (và khai báo loại đó trong src/lib/products.ts). */
export const LINES: LineInfo[] = [
  {
    line: "rua-chen",
    image: "/img/tach/rua-chen-6.webp",
    alt: "chai_nuoc_rua_chen_nanozyme_nhan",
    name: "nuoc_rua_chen",
    text: "cho_chen_dia_ly_tach_noi",
    points: ["it_bot_nen_trang_nhanh_do", "khong_de_lai_mang_tron_tren", "chi_co_mui_tinh_dau_vo"],
    more: "xem_chi_tiet_nuoc_rua_chen",
  },
  {
    line: "rua-thuc-pham",
    image: "/img/tach/rua-thuc-pham-1.webp",
    alt: "chai_nuoc_rua_thuc_pham_nanozyme",
    name: "nuoc_rua_thuc_pham",
    text: "cho_rau_la_cu_qua_trai",
    points: ["rau_la_ngam_3_phut_cu", "khu_mui_tanh_cua_ca_va", "khong_de_lai_vi_la_sau"],
    more: "xem_chi_tiet_nuoc_rua_thuc",
  },
];
