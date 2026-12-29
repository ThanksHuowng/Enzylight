import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { LineInfo } from "@/lib/lines";
import { orderField, productPage } from "@/lib/products";

/* Ba ý chính, nút Đặt hàng và Xem chi tiết của một loại sản phẩm */
export function LineActions({ line: l, className }: { line: LineInfo; className: string }) {
  const t = useTranslations("site");
  return (
    <div className={`grid justify-items-start max-[701px]:col-span-full ${className}`}>
      <ul className="mb-2 grid gap-2">
        {l.points.map((point) => (
          <li key={point} className="relative pl-[30px] before:absolute before:top-[.42em] before:left-[3px] before:h-2 before:w-[15px] before:-rotate-45 before:border-0 before:border-b-[3px] before:border-l-[3px] before:border-solid before:border-cam before:content-['']">{t(point)}</li>
        ))}
      </ul>
      <div className="nut">
        <Link className="btn" href="/lien-he" data-chon={orderField(l.line)}>{t("dat_hang")}</Link>
        <Link className="chu-link" href={productPage(l.line)} aria-label={t(l.more)}>{t("xem_chi_tiet")}</Link>
      </div>
    </div>
  );
}
