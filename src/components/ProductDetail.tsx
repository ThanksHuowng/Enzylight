"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { SpecList } from "@/components/Differences";
import { Link } from "@/i18n/navigation";
import { formatPrice, Product } from "@/lib/products";

const round = "absolute top-1/2 -mt-[26px] grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-full border-0 bg-white p-0 text-la shadow-[0_4px_18px_rgba(18,58,34,.2)] hover:bg-la hover:text-white";
const arrow = "w-6 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]";
const frame = "rounded-[10px_10px_10px_clamp(60px,9vw,140px)]";
const step = "h-[52px] w-12 cursor-pointer rounded-full border-0 bg-transparent p-0 font-site text-[26px] leading-none font-medium text-la hover:bg-[#f3efe2] disabled:cursor-default disabled:bg-transparent disabled:text-[#a9b8ac]";

type Props = { bottles: Product[]; order: string; initial: number; heading: string; intro: string; bullets: string[]; specs: string[][] };

/* Ảnh các mẫu chai và ô chọn số chai */
export function ProductDetail({ bottles, order, initial, heading, intro, bullets, specs }: Props) {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const [n, setN] = useState(initial);
  const [changed, setChanged] = useState(false);
  const [count, setCount] = useState(1);
  const index = Math.max(0, bottles.findIndex((p) => p.n === n));
  const bottle = bottles[index];

  // hết ảnh cuối thì quay về ảnh đầu
  const show = (next: number) => { setN(bottles[(next + bottles.length) % bottles.length].n); setChanged(true); };

  // tới từ trang Phân loại (…#mau-3) thì mở đúng mẫu nhãn đó
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#mau-(\d+)$/);
      if (m) { setN(+m[1]); setChanged(true); }
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  if (!bottle) return null;

  return (
    <section className="grid grid-cols-2 items-start gap-x-[clamp(32px,5vw,84px)] gap-y-10 pt-[clamp(20px,2.4vw,36px)] max-[821px]:grid-cols-[minmax(0,1fr)]">
      <div>
        <div className={`relative overflow-hidden ${frame}`}>
          {/* key đổi thì chạy lại hiệu ứng đổi chai */}
          <img key={n} className={`tach aspect-[1/1.12] h-auto w-full ${frame} ${changed ? "animate-[doi-chai_.45s_cubic-bezier(.2,.8,.3,1)]" : ""}`} src={bottle.image} alt={bottle.name} width={900} height={1200} />
          <button type="button" className={`${round} left-4`} aria-label={t("anh_truoc")} onClick={() => show(index - 1)}><svg className={arrow} viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button type="button" className={`${round} right-4`} aria-label={t("anh_sau")} onClick={() => show(index + 1)}><svg className={arrow} viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
        <p className="mt-4 font-semibold text-chu" aria-live="polite">{bottle.name}{bottle.price !== null && ` · ${formatPrice(bottle.price)}`}</p>
        <div className="mt-3.5 grid grid-cols-6 gap-2.5 max-[621px]:gap-[7px]" role="group" aria-label={t("cac_mau_chai")}>
          {bottles.map((p, i) => (
            <button key={p.n} type="button" className="cursor-pointer overflow-hidden rounded-[10px] border-0 bg-transparent p-0 aria-pressed:outline-3 aria-pressed:outline-offset-2 aria-pressed:outline-la aria-pressed:outline-solid focus-visible:outline-3 focus-visible:outline-cam focus-visible:outline-solid" aria-label={p.name} aria-pressed={i === index} onClick={() => show(i)}>
              <img className="tach aspect-[3/4] h-auto w-full" src={p.image} alt="" width={84} height={84} />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 pt-[clamp(0px,2vw,28px)]">
        <h1 className="text-[clamp(34px,3.7vw,54px)]">{heading}</h1>
        <p>{intro}</p>
        <ul className="grid gap-3">
          {bullets.map((b) => <li key={b} className="relative pl-[26px] before:absolute before:top-[.55em] before:left-0 before:h-2.5 before:w-2.5 before:rounded-full before:bg-cam before:content-['']">{b}</li>)}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex h-[52px] items-center rounded-full shadow-[inset_0_0_0_2px_var(--la)]" role="group" aria-label={t("so_chai_muon_dat")}>
            <button type="button" className={step} aria-label={t("bot_mot_chai")} disabled={count === 1} onClick={() => setCount(count - 1)}>−</button>
            <output className="min-w-[1.6em] text-center text-[18px] font-bold" aria-live="polite">{count}</output>
            <button type="button" className={step} aria-label={t("them_mot_chai")} onClick={() => setCount(Math.min(99, count + 1))}>+</button>
          </div>
          <Link className="btn" href="/lien-he" data-chon={order} data-so={count}>{ui("orderBottles", { n: count })}</Link>
          <a className="chu-link" href="https://zalo.me/0919506676" target="_blank" rel="noopener">{t("hoi_gia_qua_zalo")}</a>
        </div>
        <SpecList rows={specs} />
      </div>
    </section>
  );
}
