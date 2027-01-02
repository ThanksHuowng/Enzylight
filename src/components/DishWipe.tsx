"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { initDishWipe } from "@/lib/dishWipe";

/* Trò xịt nước rửa và lau đĩa. Phần vẽ canvas nằm ở src/lib/dishWipe.js */
export function DishWipe() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");

  useEffect(
    () =>
      initDishWipe({
        loi: { dau: ui("loiDau"), cam: ui("loiCam"), kho: ui("loiKho"), lau: ui("loiLau") },
        putBack: ui("putBack"),
        more: ui("more"),
        start: ui("start"),
        dirty: (n: number) => ui("dirty", { n }),
      }),
    [ui],
  );

  return (
    <section className="lau" id="thu-lau">
      <div className="ban">
        <button className="chai" id="chai" type="button" aria-label={t("lay_chai_nuoc_rua_chen_de")}>
          <span id="nhan-chai">
            {t("bam_de_xit")}
          </span>
          <svg viewBox="0 0 200 520" aria-hidden="true">
            <defs>
              <linearGradient id="than" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset=".62" stopColor="#fff" />
                <stop offset="1" stopColor="#e4ddc6" />
              </linearGradient>
            </defs>
            <ellipse className="bong-chai" cx="112" cy="506" rx="92" ry="12" fill="#0d2a20" />
            <g id="voi">
              <path d="M14 52c0-14 12-22 34-24l74-2c10 0 14 6 14 14v18H96V50H40c-12 0-14 6-18 8z" fill="url(#than)" />
              <path d="M90 58h26v52H90z" fill="#ebe6d6" />
            </g>
            <path d="M72 106h62v48H72z" fill="url(#than)" />
            <path d="M82 112v36M94 112v36M106 112v36M118 112v36" stroke="#e6e0cd" strokeWidth="3" />
            <path d="M62 154h82c26 6 36 22 36 46v280c0 16-10 26-26 26H46c-16 0-26-10-26-26V200c0-24 12-40 42-46z" fill="url(#than)" />
            <path d="M20 232h160v212H20z" fill="#fff6dc" />
            <path d="M20 232h160v212H20z" fill="url(#than)" opacity=".25" />
            <image href="/img/bieu-tuong.png" x="56" y="244" width={88} height={112} />
            <text x="100" y="384" textAnchor="middle" className="nhan">
              {t("nanozyme")}
            </text>
            <text x="100" y="408" textAnchor="middle" className="nhan2">
              {t("nuoc_rua_chen")}
            </text>
            <text x="100" y="426" textAnchor="middle" className="nhan2">
              {t("tu_cam_chanh_tac")}
            </text>
            <path d="M34 206c0-18 8-28 24-34" fill="none" stroke="#f5f2e8" strokeWidth="7" strokeLinecap="round" />
          </svg>
        </button>
        <div className="dia" id="dia">
          <svg viewBox="0 0 600 600" aria-hidden="true">
            <circle cx="300" cy="312" r="296" fill="#0d2a20" />
            <circle cx="300" cy="300" r="296" fill="#fff" stroke="#ebe6d8" strokeWidth="6" />
            <circle cx="300" cy="300" r="258" fill="none" stroke="#2f6b4c" strokeWidth="6" />
            <circle cx="300" cy="300" r="212" fill="#fdfcf8" stroke="#ebe6d8" strokeWidth="3" />
            <circle cx="300" cy="300" r="198" fill="#fff" />
          </svg>
          <canvas id="dau" role="img" aria-label={t("chiec_dia_dinh_dau_mo_keo")} />
          <canvas id="xa" aria-hidden="true" />
          <canvas id="bot" aria-hidden="true" />
          <div id="mieng" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>
      <div className="lau-chu">
        <h2>
          {t("thu_lau_chiec_dia_nay")}
        </h2>
        <p id="loi-nhac" aria-live="polite">
          {t("bam_vao_chai_nuoc_rua_chen")}
        </p>
        <div className="do" id="do" aria-live="polite">
          <span id="do-chu">
            {t("ban_100")}
          </span>
          <div>
            <i id="do-thanh" />
          </div>
        </div>
        <button className="btn sang" id="rua-giup" type="button">
          {t("rua_giup_toi")}
        </button>
      </div>
    </section>
  );
}
