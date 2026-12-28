"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { initHeroSwitch } from "@/lib/heroSwitch";

/* Đầu trang: hai dòng nước rửa tự đổi qua lại */
export function HeroSwitch() {
  const t = useTranslations("site");
  const ref = useRef<HTMLElement>(null);
  useEffect(() => initHeroSwitch(ref.current!), []);

  return (
    <section className="mo-dau" id="mo-dau" ref={ref}>
      <div>
        <div className="md-chon" role="group" aria-label={t("chon_dong_nuoc_rua")}>
          <button type="button" aria-pressed="true">
            {t("rua_chen")}
          </button>
          <button type="button" aria-pressed="false">
            {t("rua_thuc_pham")}
          </button>
        </div>
        <div className="md-o">
          <div className="md-y hien">
            <h1>
              {t("dau_mo_gap_enzyme_la_troi")}
            </h1>
            <p>
              {t("nuoc_rua_chen_nanozyme_u_tu")}
            </p>
            <div className="nut">
              <Link className="btn" href="/lien-he" data-chon="sl1">
                {t("dat_chai_rua_chen")}
              </Link>
              <a className="chu-link" href="#thu-lau">
                {t("thu_lau_mot_chiec_dia")}
              </a>
            </div>
          </div>
          <div className="md-y">
            <h2>
              {t("rau_cu_sach")}
              <br />
              {t("ca_thit_bot_tanh")}
            </h2>
            <p>
              {t("nuoc_rua_thuc_pham_nanozyme_de")}
            </p>
            <div className="nut">
              <Link className="btn" href="/lien-he" data-chon="sl2">
                {t("dat_chai_rua_thuc_pham")}
              </Link>
              <Link className="chu-link" href="/cach-dung">
                {t("xem_cach_ngam_rua")}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="md-anh">
        <img className="hien" src="/img/rua-chen-2.webp" alt={t("chai_nuoc_rua_chen_nanozyme_tren")} width={896} height={1200} />
        <img src="/img/rua-thuc-pham-6.webp" alt={t("chai_nuoc_rua_thuc_pham_nanozyme_3")} width={896} height={1200} />
      </div>
    </section>
  );
}
