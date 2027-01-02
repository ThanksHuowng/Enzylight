"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CERTIFICATES, VIDEO } from "@/content/showcase";

const ICONS = [
  "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-4.500",
  "M3 6c3-1.500 6-1.500 9 0v13c-3-1.500-6-1.500-9 0zM21 6c-3-1.500-6-1.500-9 0v13c3-1.500 6-1.500 9 0z",
];

/* Video ở trên, bên dưới là thẻ kính mờ trưng bày giấy chứng nhận */
export function Showcase() {
  const t = useTranslations("ui");
  const [playing, setPlaying] = useState(false);
  const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="px-[max(12px,2vw)] py-[clamp(32px,4vw,64px)]">
      <div className="overflow-hidden rounded-[28px] bg-dam bg-[radial-gradient(60%_70%_at_18%_20%,rgba(52,122,86,.55),transparent),radial-gradient(45%_70%_at_82%_75%,rgba(168,131,31,.42),transparent)] text-center text-white">
        {playing && VIDEO ? (
          <video className="block aspect-video max-h-[80vh] w-full bg-black" src={VIDEO} controls autoPlay playsInline />
        ) : (
          <div className="grid justify-items-center gap-5 px-5 pt-[clamp(48px,6vw,92px)] pb-[clamp(110px,12vw,180px)]">
            <p className="max-w-none text-[13px] font-bold tracking-[.24em] text-vang-sang uppercase">{t("showEyebrow")}</p>
            <h2 className="text-[clamp(34px,4.4vw,60px)] text-[#fdfcf8]">{t("showTitle")}</h2>
            <button type="button" disabled={!VIDEO} onClick={() => setPlaying(true)} aria-label={t("videoPlay")} className="grid h-16 w-16 cursor-pointer place-items-center rounded-full border-0 bg-nen p-0 text-dam shadow-[0_0_0_14px_rgba(255,255,255,.09)] transition-transform hover:scale-105 disabled:cursor-default disabled:hover:scale-100">
              <svg className="ml-1 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
            </button>
            <p className="text-[14px] text-white/75">{t(VIDEO ? "videoPlay" : "videoSoon")}</p>
          </div>
        )}
      </div>

      <div className="relative mx-auto -mt-[clamp(72px,8vw,110px)] w-[min(100%-24px,1200px)] rounded-3xl border border-solid border-white/70 bg-white/80 p-[clamp(18px,3vw,34px)] shadow-[0_30px_70px_rgba(15,36,25,.16)] backdrop-blur-xl">
        <div className="flex flex-wrap items-end justify-between gap-4 border-0 border-b border-solid border-ke pb-5">
          <div>
            <h2 className="text-[clamp(22px,2vw,28px)]">{t("certTitle")}</h2>
            <p className="mt-1 text-[14px]">{t("certText")}</p>
          </div>
          <Link className="chu-link" href="/gioi-thieu">{t("certMore")} →</Link>
        </div>
        <ul className="mt-6 grid grid-cols-3 gap-5 max-[701px]:grid-cols-[minmax(0,1fr)]">
          {CERTIFICATES.map((c, i) => (
            <li key={c.title} className="text-center">
              <button type="button" disabled={!c.image} onClick={() => { setZoom({ src: c.image, title: t(c.title) }); dialog.current?.showModal(); }} className="block aspect-[4/3] w-full cursor-zoom-in rounded-2xl border border-solid border-ke bg-nen p-3 shadow-[0_6px_18px_rgba(15,36,25,.06)] transition-transform hover:-translate-y-1 disabled:cursor-default disabled:hover:translate-y-0">
                <span className="grid h-full w-full place-content-center justify-items-center gap-3 overflow-hidden rounded-xl border border-dashed border-vang-sang/60 font-site text-[13px] text-phu">
                  {c.image
                    ? <img src={c.image} alt={t(c.title)} className="h-full w-full object-contain" loading="lazy" />
                    : <><svg className="w-7 fill-none stroke-vang stroke-[1.6]" viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[i]} strokeLinecap="round" strokeLinejoin="round" /></svg>{t("certPending")}</>}
                </span>
              </button>
              <p className="mx-auto mt-3 text-[14px] font-semibold text-chu">{`0${i + 1}. ${t(c.title)}`}</p>
              {c.image && <p className="mx-auto text-[13px]">{t("certZoom")}</p>}
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }} className="max-h-[90vh] max-w-[min(92vw,900px)] rounded-2xl border-0 bg-nen p-4 backdrop:bg-black/70">
        {zoom && <img src={zoom.src} alt={zoom.title} className="max-h-[75vh] w-auto" />}
        <form method="dialog" className="mt-3 text-center"><button className="btn">{t("certClose")}</button></form>
      </dialog>
    </section>
  );
}
