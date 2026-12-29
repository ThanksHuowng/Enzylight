"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FilterButton, filterRow } from "@/components/FilterButton";
import { LineActions } from "@/components/LineActions";
import { getPathname, Link } from "@/i18n/navigation";
import { LINES } from "@/lib/lines";
import { Product, productPage } from "@/lib/products";

const FILTERS = [{ line: "", name: "tat_ca" }, ...LINES];

/* Mục sản phẩm ở trang chủ: mỗi loại một thẻ, chọn một loại thì mở thêm các mẫu chai của loại đó */
export function ProductGrid({ products }: { products: Product[] }) {
  const t = useTranslations("site");
  const locale = useLocale();
  const [line, setLine] = useState("");

  return (
    <section className="grid grid-cols-[minmax(0,.62fr)_minmax(0,1.38fr)] items-start gap-x-[6vw] gap-y-10 px-(--le) pt-[clamp(64px,8vw,120px)] max-[941px]:grid-cols-[minmax(0,1fr)]" id="san-pham">
      <div className="sticky top-28 grid justify-items-start gap-4 max-[941px]:static">
        <h2>{t("san_pham_cua_enzylight")}</h2>
        <p>{t("chon_mot_loai_de_xem_cac")}</p>
        <Link className="chu-link" href="/thu-vien-anh">{t("xem_tat_ca_san_pham")}</Link>
      </div>
      <div className="grid gap-8">
        <div className={filterRow} role="group" aria-label={t("loc_theo_loai_san_pham")}>
          {FILTERS.map((f) => (
            <FilterButton key={f.line} aria-pressed={line === f.line} onClick={() => setLine(f.line)}>{t(f.name)}</FilterButton>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-[clamp(20px,2.6vw,40px)] gap-y-14 max-[701px]:grid-cols-[minmax(0,1fr)] max-[701px]:gap-y-11">
          {LINES.map((l) => {
            const open = line === l.line;
            const bottles = open ? products.filter((p) => p.line === l.line) : [];
            return (
              <article key={l.line} id={l.line} hidden={!!line && !open} className={`grid gap-y-4 max-[701px]:grid-cols-[36%_minmax(0,1fr)] max-[701px]:grid-rows-none max-[701px]:gap-x-[18px] max-[701px]:gap-y-3.5 ${open ? "col-span-full grid-cols-2 grid-rows-[auto_1fr_auto] gap-x-[clamp(20px,2.6vw,40px)]" : "grid-rows-[auto_auto_1fr]"}`}>
                <Link className={`block overflow-hidden rounded-[10px] ${open ? "row-[1/3] max-[701px]:row-auto" : ""}`} href={productPage(l.line)} tabIndex={-1} aria-hidden="true">
                  <img className="tach aspect-[1/1.08] h-auto w-full max-[701px]:aspect-[3/4]" src={l.image} alt={t(l.alt)} width={900} height={1200} loading="lazy" />
                </Link>
                <div className="mt-2 grid content-start gap-2 max-[701px]:mt-0 max-[701px]:content-center">
                  <h3>{t(l.name)}</h3>
                  <p>{t(l.text)}</p>
                </div>
                <LineActions line={l} className={open ? "content-start gap-5" : "content-between gap-2"} />
                {bottles.length > 0 && (
                  <div className="col-span-full mt-8 grid gap-5 max-[701px]:mt-5">
                    <h4 className="m-0 text-[20px]">{t("cac_mau_chai")}</h4>
                    <ul className="grid grid-cols-3 gap-x-[clamp(14px,2vw,28px)] gap-y-8 max-[701px]:grid-cols-2 max-[701px]:gap-x-3.5 max-[701px]:gap-y-6">
                      {bottles.map((p) => (
                        <li key={p.n}>
                          <a className="grid gap-3 leading-[1.4] font-semibold no-underline hover:text-la" href={`${getPathname({ href: productPage(p.line), locale })}#mau-${p.n}`}>
                            <img className="tach aspect-[3/4] h-auto w-full rounded-[10px]" src={p.image} alt={p.alt} width={900} height={1200} loading="lazy" />
                            <span>{p.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
