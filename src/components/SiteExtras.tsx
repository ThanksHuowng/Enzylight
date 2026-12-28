"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/* Thanh gọi điện trên điện thoại, nút Zalo, nút lên đầu trang, và nhớ lựa chọn đặt hàng */
export function SiteExtras() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const remember = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-chon],[data-loai]");
      if (!a) return;
      try {
        if (a.dataset.chon) { sessionStorage.setItem("chai", a.dataset.chon); sessionStorage.setItem("so", a.dataset.so || "1"); }
        if (a.dataset.loai) sessionStorage.setItem("loai", a.dataset.loai);
      } catch {}
    };
    const look = () => setShown(scrollY > 40);
    const stop = () => cancelAnimationFrame(frame.current);
    const controller = new AbortController();
    const opts = { passive: true, signal: controller.signal };
    // capture: ghi nhớ trước khi Link chuyển trang
    document.addEventListener("click", remember, { capture: true, signal: controller.signal });
    addEventListener("scroll", look, opts);
    for (const type of ["wheel", "touchstart", "keydown"]) addEventListener(type, stop, opts);
    look();
    return () => { controller.abort(); stop(); };
  }, []);

  // cuộn mượt lên trong khoảng nửa giây; người xem tự cuộn hay chạm thì thôi
  function toTop(e: React.MouseEvent) {
    e.preventDefault();
    cancelAnimationFrame(frame.current);
    const from = scrollY, start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / 550));
      scrollTo({ top: from * (1 - k) ** 3, behavior: "instant" });
      if (k < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  return (
    <>
      <div className="goi-dt">
        <a href="tel:0919506676"><svg className="net" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" /></svg>{ui("callShort")}</a>
        {pathname !== "/lien-he" && <Link className="btn" href="/lien-he">{t("dat_hang")}</Link>}
      </div>
      <div className="noi">
        <a className={shown ? "len-dau hien" : "len-dau"} href="#dau-trang" aria-label={ui("toTop")} onClick={toTop}><svg className="net" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" /></svg></a>
        <a className="zalo" href="https://zalo.me/0919506676" target="_blank" rel="noopener" aria-label={t("nhan_zalo")}>Zalo</a>
      </div>
    </>
  );
}
