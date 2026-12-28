"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const NAV = [
  { href: "/cach-dung", key: "cach_dung" },
  { href: "/bai-viet", key: "bai_viet" },
  { href: "/su-kien", key: "su_kien" },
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
      <div className="tren">
        <span>{t("cong_ty_tnhh_tmdv_quoc_te_3")}</span>
        <span className="khau">{t("cong_nghe_sach_vi_suc_khoe")}</span>
        <a href="tel:0919506676">{t("hotline_0919_506_676")}</a>
      </div>
      <header>
        <Link className="logo" href="/"><img src="/img/logo.png" alt={t("enzylight_ve_trang_chu")} width={102} height={80} /></Link>
        <nav id="menu" aria-label={t("menu_chinh")} className={menu ? "mo" : undefined}>
          <Link href="/gioi-thieu" aria-current={current("/gioi-thieu")} onClick={close}>{t("gioi_thieu")}</Link>
          <div className={sub ? "co-con mo" : "co-con"} ref={subRef}>
            <Link href="/san-pham" aria-current={current("/san-pham") ?? (pathname.startsWith("/nuoc-rua") || pathname === "/thu-vien-anh" ? "true" : undefined)} onClick={close}>{t("san_pham")}</Link>
            <button className="mo-con" type="button" aria-label={t("mo_danh_muc_san_pham")} aria-expanded={sub} aria-controls="menu-con" onClick={() => setSub(!sub)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></button>
            <div className="menu-con" id="menu-con">
              <a href={list} onClick={close}>{t("tat_ca_san_pham")}</a>
              <a href={`${list}#loai-rua-chen`} onClick={close}>{t("nuoc_rua_chen")}</a>
              <a href={`${list}#loai-rua-thuc-pham`} onClick={close}>{t("nuoc_rua_thuc_pham")}</a>
            </div>
          </div>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={close}>{t(n.key)}</Link>
          ))}
        </nav>
        <div className="tieng" role="group" aria-label="Ngôn ngữ / Language">
          {routing.locales.map((l) => (
            <button key={l} type="button" lang={l} aria-label={l === "vi" ? "Tiếng Việt" : "English"} aria-pressed={l === locale} onClick={() => router.replace(pathname, { locale: l })}>{l.toUpperCase()}</button>
          ))}
        </div>
        <Link className="btn" href="/lien-he">{t("dat_hang")}</Link>
        <button className="mo-menu" type="button" aria-label={t("mo_menu")} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><svg className="net" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
      </header>
    </>
  );
}
