"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link } from "@/i18n/navigation";
import { FilterButton, filterRow } from "@/components/FilterButton";
import { initProductStrip } from "@/lib/productStrip";
import { Product, productPage } from "@/lib/products";

const FILTERS = [["", "tat_ca"], ["rua-chen", "nuoc_rua_chen"], ["rua-thuc-pham", "nuoc_rua_thuc_pham"]] as const;

export function ProductStrip({ products }: { products: Product[] }) {
  const t = useTranslations("site");
  const locale = useLocale();
  const [line, setLine] = useState("");
  const day = useRef<HTMLDivElement>(null);
  const filters = useRef<HTMLDivElement>(null);

  useEffect(() => initProductStrip(day.current!, filters.current!), []);
  useEffect(() => { day.current!.scrollLeft = 0; }, [line]);

  return (
    <section aria-labelledby="ten-nhan">
      <div className="nhan-dau">
        <div><h2 id="ten-nhan">{t("phan_loai_san_pham")}</h2><p>{t("chon_loai_ban_can_moi_loai")}</p></div>
        <div className={`${filterRow} order-3 flex-[1_0_100%]`} role="group" aria-label={t("loc_theo_loai_san_pham")} ref={filters}>
          {FILTERS.map(([value, key]) => (
            <FilterButton key={key} aria-pressed={line === value} onClick={() => setLine(value)}>
              {t(key)} <b className="ml-1.5 font-normal">{products.filter((p) => !value || p.line === value).length}</b>
            </FilterButton>
          ))}
        </div>
        <Link className="chu-link" href="/thu-vien-anh">{t("xem_tat_ca_san_pham")}</Link>
      </div>
      <div className="day" tabIndex={0} role="group" aria-label={t("cac_mau_chai_keo_ngang_de")} ref={day}>
        {products.map((p) => (
          <a key={`${p.line}-${p.n}`} href={`${getPathname({ href: productPage(p.line), locale })}#mau-${p.n}`} hidden={!!line && p.line !== line}>
            <img className="tach" src={p.image} alt={p.alt} width={900} height={1200} loading="lazy" />
            <h3>{p.name}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
