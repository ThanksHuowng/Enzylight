import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteExtras } from "@/components/SiteExtras";
import { routing } from "@/i18n/routing";
import "../globals.css";

const roboto = Roboto({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-roboto" });

export const metadata: Metadata = {
  // đặt NEXT_PUBLIC_SITE_URL là tên miền thật để ảnh chia sẻ có địa chỉ đầy đủ
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={roboto.variable} data-scroll-behavior="smooth">
      {/* tiện ích trình duyệt hay chèn thuộc tính vào body trước khi React chạy */}
      <body id="dau-trang" className="max-[701px]:pb-[calc(64px+env(safe-area-inset-bottom))]" suppressHydrationWarning>
        <NextIntlClientProvider>
          <Header />
          {children}
          <Footer />
          <SiteExtras />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
