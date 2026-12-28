"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Line, productImage, products } from "@/lib/products";

type Props = { line: Line; order: string; initial: number; heading: string; intro: string; bullets: string[]; specs: string[][] };

/* Ảnh các mẫu chai và ô chọn số chai */
export function ProductDetail({ line, order, initial, heading, intro, bullets, specs }: Props) {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const bottles = products.filter((p) => p.line === line);
  const [n, setN] = useState(initial);
  const [changed, setChanged] = useState(false);
  const [count, setCount] = useState(1);
  const bottle = bottles.find((p) => p.n === n)!;

  const show = (next: number) => { setN(((next - 1 + bottles.length) % bottles.length) + 1); setChanged(true); };

  // tới từ trang Phân loại (…#mau-3) thì mở đúng mẫu nhãn đó
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#mau-([1-6])$/);
      if (m) { setN(+m[1]); setChanged(true); }
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <section className="mot">
      <div className="mot-anh">
        <div className="khung-anh">
          {/* key đổi thì chạy lại hiệu ứng đổi chai */}
          <img key={n} className={changed ? "lon tach doi" : "lon tach"} src={productImage(bottle)} alt={t(bottle.name)} width={900} height={1200} />
          <button type="button" className="truoc" aria-label={t("anh_truoc")} onClick={() => show(n - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" className="sau" aria-label={t("anh_sau")} onClick={() => show(n + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
        <p aria-live="polite">{t(bottle.name)}</p>
        <div className="mau" role="group" aria-label={t("cac_mau_chai")}>
          {bottles.map((p) => (
            <button key={p.n} type="button" aria-label={t(p.name)} aria-pressed={p.n === n} onClick={() => show(p.n)}>
              <img className="tach" src={productImage(p)} alt="" width={84} height={84} />
            </button>
          ))}
        </div>
      </div>
      <div className="mot-chu">
        <h1>{heading}</h1>
        <p>{intro}</p>
        <ul>{bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        <div className="mua">
          <div className="so" role="group" aria-label={t("so_chai_muon_dat")}>
            <button type="button" aria-label={t("bot_mot_chai")} disabled={count === 1} onClick={() => setCount(count - 1)}>−</button>
            <output aria-live="polite">{count}</output>
            <button type="button" aria-label={t("them_mot_chai")} onClick={() => setCount(Math.min(99, count + 1))}>+</button>
          </div>
          <Link className="btn" href="/lien-he" data-chon={order} data-so={count}>{ui("orderBottles", { n: count })}</Link>
          <a className="chu-link" href="https://zalo.me/0919506676" target="_blank" rel="noopener">{t("hoi_gia_qua_zalo")}</a>
        </div>
        <dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </section>
  );
}
