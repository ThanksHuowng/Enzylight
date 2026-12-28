"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { FilterButton, filterRow } from "@/components/FilterButton";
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
    <section className="grid gap-7 pt-[clamp(40px,5vw,72px)]" id="can-rua-gi">
      <h1>{t("hom_nay_bep_ban_co_gi")}</h1>
      <div className={filterRow} role="group" aria-label={t("chon_mon_can_rua")}>
        {dishes.map((d, j) => (
          <FilterButton key={d.image} aria-pressed={i === j} onClick={() => setI(j)}>{ui(`dish${j}Name`)}</FilterButton>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] overflow-hidden bg-[#edf3ea] rounded-[10px_10px_10px_clamp(60px,9vw,140px)] max-[621px]:grid-cols-[minmax(0,1fr)]" aria-live="polite">
        <img className="h-[clamp(380px,40vw,540px)] w-full object-cover object-[50%_40%] max-[621px]:h-[340px]" src={`/img/${dish.image}.webp`} alt={ui("bottleAlt", { line })} width={896} height={1200} />
        <div className="grid content-center justify-items-start gap-3.5 p-[clamp(28px,5vw,80px)]">
          <p className="max-w-none text-[clamp(54px,8vw,116px)] leading-[1.05] font-bold tracking-[-.03em] text-la">{ui(`dish${i}Amount`)}</p>
          <h3>{ui("dishTitle", { dish: ui(`dish${i}Name`), line })}</h3>
          <p>{ui(`dish${i}Text`)}</p>
          <Link className="btn mt-2.5" href={food ? "/nuoc-rua-thuc-pham" : "/nuoc-rua-chen"}>{t("xem_chai_nay")}</Link>
        </div>
      </div>
    </section>
  );
}
