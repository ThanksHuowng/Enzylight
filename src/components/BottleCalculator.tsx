"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/* Ước tính: khoảng sáu tuần một chai cho gia đình bốn người */
export function BottleCalculator() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const [n, setN] = useState(4);
  const weeks = 24 / n;

  return (
    <section className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-x-[7vw] gap-y-10 bg-[#f3efe2] max-[821px]:grid-cols-[minmax(0,1fr)]" id="tinh">
      <div className="grid gap-[18px]">
        <h2>{t("mot_chai_dung_duoc_bao_lau")}</h2>
        <label className="text-[19px] font-semibold" htmlFor="nguoi">{t("nha_ban_co_may_nguoi")}</label>
        <input className="m-0 h-11 w-full cursor-pointer accent-la" id="nguoi" type="range" min="1" max="10" value={n} onChange={(e) => setN(+e.target.value)} aria-valuetext={ui("people", { n })} />
        <div className="-mx-[3px] flex max-[621px]:grid max-[621px]:grid-cols-5" role="group" aria-label={t("bam_vao_hinh_de_chon_so")}>
          {Array.from({ length: 10 }, (_, i) => (
            <button key={i} type="button" className="group h-20 flex-[0_1_58px] cursor-pointer touch-manipulation rounded-[10px] border-0 bg-transparent px-[3px] py-1.5" aria-pressed={i + 1 === n} aria-label={ui("people", { n: i + 1 })} onClick={() => setN(i + 1)}>
              <svg className={`h-full w-full transition-transform duration-150 group-hover:-translate-y-1 ${i >= n ? "fill-[#bfd0c0]" : "fill-la"}`} viewBox="0 0 48 64" aria-hidden="true"><circle cx="24" cy="15" r="13" /><path d="M3 64V52a21 21 0 0 1 42 0v12z" /></svg>
            </button>
          ))}
        </div>
        <p><b className="text-chu">{ui("people", { n })}</b></p>
      </div>
      <div className="grid gap-[18px]" aria-live="polite">
        <p className="text-[19px]"><b className="block text-[clamp(52px,6.6vw,100px)] leading-[1.08] tracking-[-.03em] text-la">{weeks < 3.5 ? ui("days", { n: Math.round(weeks * 7) }) : ui("weeks", { n: Math.round(weeks) })}</b> {t("cho_mot_chai_340ml")}</p>
        <p className="text-[19px]"><b className="block text-[clamp(52px,6.6vw,100px)] leading-[1.08] tracking-[-.03em] text-la">{ui("bottles", { n: Math.ceil(52 / weeks) })}</b> {t("cho_ca_nam")}</p>
        <small className="text-[15px] text-phu">{t("uoc_tinh_tu_muc_khoang_sau")}</small>
      </div>
    </section>
  );
}
