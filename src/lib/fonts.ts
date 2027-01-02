import { Inter, Playfair_Display } from "next/font/google";

// chữ thường và chữ tiêu đề có chân, cả hai đủ dấu tiếng Việt
export const sans = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-chu" });
export const serif = Playfair_Display({ subsets: ["latin", "vietnamese"], variable: "--font-tieu-de" });
export const fontVars = `${sans.variable} ${serif.variable}`;
