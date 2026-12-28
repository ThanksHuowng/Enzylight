"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link } from "@/i18n/navigation";
import { formatPrice, Line, orderField, Product, productPage } from "@/lib/products";

const LINES = [["", "tat_ca"], ["rua-chen", "nuoc_rua_chen"], ["rua-thuc-pham", "nuoc_rua_thuc_pham"]] as const;
const DISHES = [["dish", "chen_dia"], ["veg", "rau_cu"], ["meat", "thit_ca"]] as const;
const GROUPS = [
  { line: "rua-chen", title: "nuoc_rua_chen", text: "cho_chen_dia_ly_tach_noi", more: "xem_chi_tiet_nuoc_rua_chen" },
  { line: "rua-thuc-pham", title: "nuoc_rua_thuc_pham", text: "ngam_rua_rau_cu_trai_cay", more: "xem_chi_tiet_nuoc_rua_thuc" },
] as const;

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
  const shown = products.filter((p) => {
    const text = words([p.name, t(GROUPS.find((g) => g.line === p.line)!.title), p.keywords].join(" "));
    return (!line || p.line === line) && (!dish || p.dishes.includes(dish)) && typed.every((w) => text.some((x) => x.startsWith(w)));
  });

  return (
    <>
      <div className="pl-dau">
        <h1>{t("phan_loai_san_pham")}</h1>
        <p>{t("hai_loai_nanozyme_cho_hai_viec")}</p>
        <form className="tim" role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
          <svg className="net" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("tim_san_pham_vi_du_rau")} aria-label={t("tim_san_pham_theo_ten")} autoComplete="off" />
        </form>
        <div className="hang-loc"><span>{t("theo_loai")}</span>
          <div className="loc" role="group" aria-label={t("loc_theo_loai_san_pham")}>
            {LINES.map(([value, key]) => (
              <button key={key} type="button" aria-pressed={!dish && line === value} onClick={() => pickLine(value)}>
                {t(key)} <b>{products.filter((p) => !value || p.line === value).length}</b>
              </button>
            ))}
          </div>
        </div>
        <div className="hang-loc"><span>{t("can_rua_mon_gi")}</span>
          <div className="loc" role="group" aria-label={t("loc_theo_mon_can_rua")}>
            {DISHES.map(([value, key]) => (
              <button key={value} type="button" aria-pressed={dish === value} onClick={() => pickDish(value)}>{t(key)}</button>
            ))}
          </div>
        </div>
        <p className="so-chai" aria-live="polite">{ui("productCount", { n: shown.length })}</p>
      </div>

      {GROUPS.map((g, i) => {
        const items = shown.filter((p) => p.line === g.line);
        return (
          <div key={g.line} style={{ display: "contents" }}>
            {i > 0 && items.length > 0 && shown.length > items.length && <hr className="ngan" />}
            <section className="nhom" id={g.line} hidden={!items.length}>
              <div className="nhom-dau"><h2>{t(g.title)}</h2><p>{t(g.text)}</p><Link className="chu-link" href={productPage(g.line as Line)}>{t(g.more)}</Link></div>
              <ul>
                {items.map((p) => (
                  <li key={p.n}>
                    <a href={`${getPathname({ href: productPage(p.line), locale })}#mau-${p.n}`}>
                      <img className="tach" src={p.image} alt={p.alt} width={900} height={1200} loading="lazy" />
                      <h3>{p.name}</h3>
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

      <div className="khong-co" hidden={shown.length > 0}>
        <h2>{t("khong_tim_thay_san_pham_nao")}</h2>
        <p>{t("thu_go_ngan_hon_hoac_xem")}</p>
        <button className="btn" type="button" onClick={() => { setQuery(""); pickLine(""); input.current?.focus(); }}>{t("xem_tat_ca_san_pham")}</button>
      </div>
    </>
  );
}
