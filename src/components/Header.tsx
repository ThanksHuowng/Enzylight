"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// mốc 941px: từ đó trở xuống menu gập lại
const navLink = "flex min-h-11 items-center text-[16px] font-semibold no-underline hover:text-la aria-[current]:text-la max-[941px]:min-h-[50px] max-[941px]:border-0 max-[941px]:border-t max-[941px]:border-solid max-[941px]:border-ke";
const subLink = "flex min-h-[46px] items-center whitespace-nowrap rounded-[9px] px-3.5 text-[16px] font-semibold no-underline hover:bg-[#f3efe2] hover:text-[#1f6f33] focus-visible:bg-[#f3efe2] focus-visible:text-[#1f6f33] max-[941px]:min-h-[50px]";
const round = "rounded-full border-0 font-site cursor-pointer";

const NAV = [
  { href: "/cach-dung", key: "cach_dung" },
  { href: "/bai-viet", key: "bai_viet" },
] as const;

export function Header() {
  const t = useTranslations("site");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(false);
  const subRef = useRef<HTMLDivElement>(null);
  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);
  const close = () => { setMenu(false); setSub(false); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setSub(false); };
    const click = (e: MouseEvent) => { if (!subRef.current?.contains(e.target as Node)) setSub(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("click", click); };
  }, []);

  // link có #loai-… dùng thẻ <a> để trang lọc nhận được hashchange
  const list = getPathname({ href: "/thu-vien-anh", locale });

  return (
    <>
      <a className="skip" href="#noi-dung">{t("toi_noi_dung_chinh")}</a>
      <div className="flex gap-7 bg-dam px-(--le) py-2 text-[14px] font-bold text-white max-[701px]:justify-center">
        <span className="flex-1 max-[701px]:hidden">{t("cong_ty_tnhh_tmdv_quoc_te_3")}</span>
        <span className="max-[941px]:hidden">{t("cong_nghe_sach_vi_suc_khoe")}</span>
        <a className="whitespace-nowrap no-underline" href="tel:0919506676">{t("hotline_0919_506_676")}</a>
      </div>
      <header className="sticky top-0 z-40 flex min-h-20 flex-wrap items-center gap-x-8 gap-y-0 border-0 border-b border-solid border-ke bg-nen/90 px-(--le) backdrop-blur-md max-[941px]:gap-x-3 max-[701px]:gap-x-2 max-[361px]:gap-x-1.5 shadow-[0_4px_16px_rgba(11,58,34,.1)]">
        <Link href="/"><img className="h-[68px] w-[86px] object-contain max-[701px]:w-[76px] max-[361px]:w-[60px]" src="/img/logo.png" alt={t("enzylight_ve_trang_chu")} width={102} height={80} /></Link>
        <nav id="menu" aria-label={t("menu_chinh")} className={`ml-auto flex gap-8 max-[941px]:order-3 max-[941px]:m-0 max-[941px]:flex-[1_0_100%] max-[941px]:flex-col max-[941px]:gap-0 max-[941px]:pb-3 ${menu ? "" : "max-[941px]:hidden"}`}>
          <Link className={navLink} href="/gioi-thieu" aria-current={current("/gioi-thieu")} onClick={close}>{t("gioi_thieu")}</Link>
          <div className="group relative flex items-center max-[941px]:flex-wrap" ref={subRef}>
            <a className={`${navLink} max-[941px]:flex-1`} href={list} aria-current={current("/thu-vien-anh") ?? (pathname.startsWith("/nuoc-rua") || pathname === "/san-pham" ? "true" : undefined)} onClick={close}>{t("san_pham")}</a>
            <button className="grid h-11 w-[30px] cursor-pointer place-items-center border-0 bg-transparent p-0 text-inherit max-[941px]:h-[50px] max-[941px]:w-[52px]" type="button" aria-label={t("mo_danh_muc_san_pham")} aria-expanded={sub} aria-controls="menu-con" onClick={() => setSub(!sub)}>
              <svg className={`w-4 fill-none stroke-current stroke-[2.5] transition-transform duration-150 [stroke-linecap:round] [stroke-linejoin:round] min-[941px]:group-hover:rotate-180 max-[941px]:w-5 ${sub ? "rotate-180" : ""}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
            </button>
            <div id="menu-con" className={`absolute top-full -left-[18px] z-30 min-w-[240px] rounded-[14px] bg-white p-2 text-chu shadow-[0_14px_36px_rgba(11,58,34,.2)] transition-[opacity,visibility] duration-150 min-[941px]:group-hover:visible min-[941px]:group-hover:opacity-100 max-[941px]:static max-[941px]:flex-[1_0_100%] max-[941px]:bg-transparent max-[941px]:pt-0 max-[941px]:pr-0 max-[941px]:pb-2 max-[941px]:pl-[18px] max-[941px]:shadow-none max-[941px]:transition-none ${sub ? "visible opacity-100" : "invisible opacity-0 max-[941px]:hidden"}`}>
              <a className={subLink} href={list} onClick={close}>{t("tat_ca_san_pham")}</a>
              <a className={subLink} href={`${list}#loai-rua-chen`} onClick={close}>{t("nuoc_rua_chen")}</a>
              <a className={subLink} href={`${list}#loai-rua-thuc-pham`} onClick={close}>{t("nuoc_rua_thuc_pham")}</a>
            </div>
          </div>
          {NAV.map((n) => (
            <Link key={n.href} className={navLink} href={n.href} aria-current={current(n.href)} onClick={close}>{t(n.key)}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 rounded-full bg-[#f3efe2] p-[3px] max-[941px]:ml-auto" role="group" aria-label="Ngôn ngữ / Language">
          {routing.locales.map((l) => (
            <button key={l} className={`${round} min-h-10 min-w-[42px] bg-transparent px-2.5 py-0 text-[14px] leading-[normal] font-bold text-dam aria-pressed:bg-white aria-pressed:shadow-[0_1px_5px_rgba(18,58,34,.22)] max-[701px]:min-w-[34px] max-[701px]:px-1.5`} type="button" lang={l} aria-label={l === "vi" ? "Tiếng Việt" : "English"} aria-pressed={l === locale} onClick={() => router.replace(pathname, { locale: l })}>{l.toUpperCase()}</button>
          ))}
        </div>
        <Link className="btn -ml-4 min-h-[46px] px-6 max-[941px]:ml-0 max-[701px]:px-4 max-[361px]:px-2.5 max-[361px]:text-[15px]" href="/lien-he">{t("dat_hang")}</Link>
        <button className={`${round} hidden h-[46px] w-[46px] place-items-center bg-[#f3efe2] p-0 text-dam max-[941px]:grid`} type="button" aria-label={t("mo_menu")} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><svg className="net w-6" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
      </header>
    </>
  );
}
