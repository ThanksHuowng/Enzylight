"use client";

import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";

const subscribe = () => () => {};
// ngày tính ở máy người xem, không đóng cứng lúc build
function nextSaturday() {
  const d = new Date();
  d.setDate(d.getDate() + (6 - d.getDay()));
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export function NextSaturday() {
  const ui = useTranslations("ui");
  const locale = useLocale();
  const value = useSyncExternalStore(subscribe, nextSaturday, () => "");
  const [y, m, d] = value.split("-").map(Number);
  const month = value ? new Date(y, m, d).toLocaleDateString(locale, { month: "long" }) : "";

  return (
    <p className="font-semibold text-chu">
      <b className="block text-[clamp(50px,5.6vw,84px)] leading-[1.05] tracking-[-.03em] text-la">{value && d}</b>
      <span>{value && ui("saturday", { m: m + 1, month })}</span>
    </p>
  );
}
