"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const floating = "grid h-[50px] w-[50px] place-items-center rounded-full font-bold no-underline shadow-[0_4px_18px_rgba(0,0,0,.25)]";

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
      <div className="fixed inset-x-0 bottom-0 z-30 hidden gap-2.5 bg-white px-3 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] shadow-[0_-2px_14px_rgba(0,0,0,.14)] max-[701px]:flex">
        <a className="flex min-h-12 flex-auto items-center justify-center gap-2 rounded-full border-2 border-solid border-la px-3 font-bold whitespace-nowrap text-la no-underline" href="tel:0919506676"><svg className="net w-5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" /></svg>{ui("callShort")}</a>
        {pathname !== "/lien-he" && <Link className="btn min-h-12 flex-auto gap-2 px-3" href="/lien-he">{t("dat_hang")}</Link>}
      </div>
      <div className="fixed right-5 bottom-5 z-30 grid gap-2.5 max-[701px]:right-3.5 max-[701px]:bottom-[calc(78px+env(safe-area-inset-bottom))]">
        <a className={`${floating} bg-white text-[13px] text-la transition-[opacity,translate,visibility] duration-200 ${shown ? "visible" : "invisible translate-y-2.5 opacity-0"}`} href="#dau-trang" aria-label={ui("toTop")} onClick={toTop}><svg className="net w-[22px]" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" /></svg></a>
        <a className={`${floating} zalo-nut`} href="https://zalo.me/0919506676" target="_blank" rel="noopener" aria-label={t("nhan_zalo")}>Zalo</a>
      </div>
    </>
  );
}
