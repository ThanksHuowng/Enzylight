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
    <section className="tinh" id="tinh">
      <div>
        <h2>{t("mot_chai_dung_duoc_bao_lau")}</h2>
        <label htmlFor="nguoi">{t("nha_ban_co_may_nguoi")}</label>
        <input id="nguoi" type="range" min="1" max="10" value={n} onChange={(e) => setN(+e.target.value)} aria-valuetext={ui("people", { n })} />
        <div className="nguoi" role="group" aria-label={t("bam_vao_hinh_de_chon_so")}>
          {Array.from({ length: 10 }, (_, i) => (
            <button key={i} type="button" className={i >= n ? "tat" : undefined} aria-pressed={i + 1 === n} aria-label={ui("people", { n: i + 1 })} onClick={() => setN(i + 1)}>
              <svg viewBox="0 0 48 64" aria-hidden="true"><circle cx="24" cy="15" r="13" /><path d="M3 64V52a21 21 0 0 1 42 0v12z" /></svg>
            </button>
          ))}
        </div>
        <p className="chon-nguoi"><b>{ui("people", { n })}</b></p>
      </div>
      <div className="ket" aria-live="polite">
        <p><b>{weeks < 3.5 ? ui("days", { n: Math.round(weeks * 7) }) : ui("weeks", { n: Math.round(weeks) })}</b> {t("cho_mot_chai_340ml")}</p>
        <p><b>{ui("bottles", { n: Math.ceil(52 / weeks) })}</b> {t("cho_ca_nam")}</p>
        <small>{t("uoc_tinh_tu_muc_khoang_sau")}</small>
      </div>
    </section>
  );
}
