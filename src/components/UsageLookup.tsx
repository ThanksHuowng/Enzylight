"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import dishes from "@/content/dishes.json";

/* Chọn món cần rửa để xem ngâm bao lâu, bơm bao nhiêu */
export function UsageLookup() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const [i, setI] = useState(0);
  const dish = dishes[i];
  const food = dish.line === "food";
  const line = t(food ? "nuoc_rua_thuc_pham" : "nuoc_rua_chen").toLowerCase();

  return (
    <section className="can" id="can-rua-gi">
      <h1>{t("hom_nay_bep_ban_co_gi")}</h1>
      <div className="loc" role="group" aria-label={t("chon_mon_can_rua")}>
        {dishes.map((d, j) => (
          <button key={d.image} type="button" aria-pressed={i === j} onClick={() => setI(j)}>{ui(`dish${j}Name`)}</button>
        ))}
      </div>
      <div className="tra" aria-live="polite">
        <img src={`/img/${dish.image}.webp`} alt={ui("bottleAlt", { line })} width={896} height={1200} />
        <div>
          <p className="so-lon">{ui(`dish${i}Amount`)}</p>
          <h3>{ui("dishTitle", { dish: ui(`dish${i}Name`), line })}</h3>
          <p>{ui(`dish${i}Text`)}</p>
          <Link className="btn" href={food ? "/nuoc-rua-thuc-pham" : "/nuoc-rua-chen"}>{t("xem_chai_nay")}</Link>
        </div>
      </div>
    </section>
  );
}
