"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FilterButton, filterRow } from "@/components/FilterButton";
import { LineActions } from "@/components/LineActions";
import { getPathname, Link } from "@/i18n/navigation";
import { LINES } from "@/lib/lines";
import { formatPrice, orderField, Product, productPage } from "@/lib/products";

const FILTERS = [{ line: "", name: "tat_ca" }, ...LINES];
const DISHES = [["dish", "chen_dia"], ["veg", "rau_cu"], ["meat", "thit_ca"]] as const;

// bỏ dấu để gõ "rau cu" cũng ra "Rau củ"
const words = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

export function ProductFilter({ products }: { products: Product[] }) {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const locale = useLocale();
  const [line, setLine] = useState("");
  const [dish, setDish] = useState("");
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // tới từ menu con (…#loai-rua-chen) thì lọc sẵn đúng loại
    const fromHash = () => {
      const m = location.hash.match(/^#loai-(rua-chen|rua-thuc-pham)$/);
      setLine(m ? m[1] : ""); setDish(""); setQuery("");
      if (m) scrollTo({ top: 0, behavior: "instant" });
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  const remember = (value: string) => history.replaceState(history.state, "", `#loai-${value || "tat-ca"}`);
  // chọn loại thì bỏ chọn món và ngược lại, để hai hàng lọc không chọi nhau
  const pickLine = (value: string) => { setLine(value); setDish(""); remember(value); };
  const pickDish = (value: string) => { setDish(dish === value ? "" : value); setLine(""); remember(""); };

  const typed = words(query);
  // đang tìm theo tên hoặc theo món thì thu gọn phần đầu mỗi loại, để thấy ngay các chai tìm được
  const searching = !!dish || typed.length > 0;
  const shown = products.filter((p) => {
    const text = words([p.name, t(LINES.find((l) => l.line === p.line)!.name), p.keywords].join(" "));
    return (!line || p.line === line) && (!dish || p.dishes.includes(dish)) && typed.every((w) => text.some((x) => x.startsWith(w)));
  });

  return (
    <>
      <div className="grid justify-items-start gap-5 px-(--le) pt-[clamp(40px,5vw,72px)] pb-[clamp(48px,5vw,72px)]">
        <h1>{t("san_pham_cua_enzylight")}</h1>
        <p>{t("hai_loai_nanozyme_cho_hai_viec")}</p>
        <form className="relative mt-2 w-full max-w-[560px]" role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
          <svg className="net pointer-events-none absolute top-[17px] left-5 w-[22px] text-la" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input className="h-14 w-full rounded-full border-2 border-solid border-la bg-white py-0 pr-5 pl-[54px] font-site text-[17px] leading-[normal] text-chu placeholder:text-phu" ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("tim_san_pham_vi_du_rau")} aria-label={t("tim_san_pham_theo_ten")} autoComplete="off" />
        </form>
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5"><span className="min-w-[8.4em] font-bold max-[701px]:flex-[1_0_100%]">{t("theo_loai")}</span>
          <div className={filterRow} role="group" aria-label={t("loc_theo_loai_san_pham")}>
            {FILTERS.map(({ line: value, name }) => (
              <FilterButton key={value} aria-pressed={!dish && line === value} onClick={() => pickLine(value)}>
                {t(name)} <b className="ml-1.5 font-normal">{products.filter((p) => !value || p.line === value).length}</b>
              </FilterButton>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2.5"><span className="min-w-[8.4em] font-bold max-[701px]:flex-[1_0_100%]">{t("can_rua_mon_gi")}</span>
          <div className={filterRow} role="group" aria-label={t("loc_theo_mon_can_rua")}>
            {DISHES.map(([value, key]) => (
              <FilterButton key={value} aria-pressed={dish === value} onClick={() => pickDish(value)}>{t(key)}</FilterButton>
            ))}
          </div>
        </div>
        <p className="font-bold text-chu" aria-live="polite">{ui("productCount", { n: shown.length })}</p>
      </div>

      {LINES.map((g, i) => {
        const items = shown.filter((p) => p.line === g.line);
        return (
          <div key={g.line} style={{ display: "contents" }}>
            {i > 0 && items.length > 0 && shown.length > items.length && <hr className="mx-(--le) mt-0 mb-[clamp(48px,5vw,72px)] h-0 border-0 border-t-2 border-solid border-la" />}
            <section className="px-(--le) pt-0 pb-[clamp(48px,5vw,72px)]" id={g.line} hidden={!items.length}>
              <div className={searching ? "mb-7" : "grid grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-[clamp(28px,5vw,84px)] gap-y-4 max-[701px]:grid-cols-[36%_minmax(0,1fr)] max-[701px]:grid-rows-none max-[701px]:gap-x-[18px] max-[701px]:gap-y-3.5"}>
                {!searching && (
                  <Link className="row-[1/3] block overflow-hidden rounded-[10px_10px_10px_clamp(60px,9vw,140px)] max-[701px]:row-auto max-[701px]:rounded-[10px_10px_10px_40px]" href={productPage(g.line)} tabIndex={-1} aria-hidden="true">
                    <img className="tach aspect-[1/.98] h-auto w-full max-[701px]:aspect-[3/4]" src={g.image} alt={t(g.alt)} width={900} height={1200} />
                  </Link>
                )}
                <div className="mt-[clamp(0px,2vw,28px)] grid content-start gap-3.5 max-[701px]:mt-0 max-[701px]:content-center max-[701px]:gap-2"><h2>{t(g.name)}</h2><p>{t(g.text)}</p></div>
                {!searching && <LineActions line={g} className="content-start gap-5" />}
              </div>
              {!searching && <h3 className="mt-[clamp(36px,4vw,56px)] mb-6 text-[clamp(20px,1.8vw,26px)]">{t("cac_mau_chai")}</h3>}
              <ul className="grid grid-cols-3 gap-x-[clamp(16px,2.4vw,36px)] gap-y-12 max-[701px]:grid-cols-2 max-[701px]:gap-x-3.5 max-[701px]:gap-y-8">
                {items.map((p) => (
                  <li key={p.n}>
                    <a className="group block no-underline" href={`${getPathname({ href: productPage(p.line), locale })}#mau-${p.n}`}>
                      <img className="tach aspect-[3/4] h-auto w-full rounded-[10px] object-cover! object-[50%_10%]!" src={p.image} alt={p.alt} width={900} height={1200} loading="lazy" />
                      <h3 className="mt-[18px] text-[clamp(17px,1.4vw,20px)] leading-[1.4] font-semibold tracking-[0] group-hover:text-la">{p.name}</h3>
                      {p.price !== null && <p>{formatPrice(p.price)}</p>}
                    </a>
                    <Link className="chu-link" href="/lien-he" data-chon={orderField(p.line)} aria-label={ui("orderName", { name: p.name })}>{t("dat_chai_nay")}</Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        );
      })}

      <div className="grid justify-items-start gap-4 px-(--le) pt-2 pb-[clamp(72px,9vw,128px)]" hidden={shown.length > 0}>
        <h2 className="text-[clamp(26px,2.6vw,36px)]">{t("khong_tim_thay_san_pham_nao")}</h2>
        <p>{t("thu_go_ngan_hon_hoac_xem")}</p>
        <button className="btn" type="button" onClick={() => { setQuery(""); pickLine(""); input.current?.focus(); }}>{t("xem_tat_ca_san_pham")}</button>
      </div>
    </>
  );
}
