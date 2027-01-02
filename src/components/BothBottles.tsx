"use client";

import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";

type Props = { title: string; text: string; primaryLabel: string; secondLabel: string; secondHref: string };

/* Hai chai cuối trang: cuộn tới thì nhô lên, trỏ chuột vào khung thì nhún */
export function BothBottles({ title, text, primaryLabel, secondLabel, secondHref }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const box = ref.current!;
    const bottles = box.querySelector<HTMLElement>(".ruoc-chai")!;
    const controller = new AbortController();
    const { signal } = controller;
    const seen = new IntersectionObserver(([o]) => {
      if (o.intersectionRatio >= 0.35) box.classList.add("toi");
      else if (!o.isIntersecting) box.classList.remove("toi", "nhun");
    }, { threshold: [0, 0.35] });
    seen.observe(box);
    const bounce = (e: PointerEvent) => { if (e.pointerType === "mouse") box.classList.add("nhun"); };
    box.addEventListener("pointerenter", bounce, { signal });
    bottles.addEventListener("pointerenter", bounce, { signal });
    bottles.lastElementChild!.addEventListener("animationend", (e) => {
      if ((e as AnimationEvent).animationName === "nhun") box.classList.remove("nhun");
    }, { signal });
    return () => { controller.abort(); seen.disconnect(); };
  }, []);

  return (
    <section className="ruoc grid grid-cols-2 items-center gap-x-[5vw] gap-y-0 overflow-hidden bg-[#f1ecdd] py-0 pr-0 pl-(--le) max-[701px]:grid-cols-[minmax(0,1fr)] max-[701px]:px-(--le)" ref={ref}>
      <div className="grid justify-items-start gap-[22px] py-[clamp(48px,6vw,88px)] max-[701px]:pb-3">
        <h2>{title}</h2>
        <p className="text-chu">{text}</p>
        <div className="nut">
          <Link className="btn" href="/lien-he" data-chon="hai">{primaryLabel}</Link>
          {secondHref.startsWith("http")
            ? <a className="chu-link" href={secondHref} target="_blank" rel="noopener">{secondLabel}</a>
            : <Link className="chu-link" href={secondHref}>{secondLabel}</Link>}
        </div>
      </div>
      <div className="ruoc-chai" aria-hidden="true">
        <span><img src="/img/tach/rua-chen-2.webp" alt="" width={900} height={1200} loading="lazy" /></span>
        <span><img src="/img/tach/rua-thuc-pham-3.webp" alt="" width={900} height={1200} loading="lazy" /></span>
      </div>
    </section>
  );
}
