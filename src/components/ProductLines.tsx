import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { orderField, productPage } from "@/lib/products";

const LINES = [
  { line: "rua-chen", image: "/img/tach/rua-chen-6.webp", alt: "chai_nuoc_rua_chen_nanozyme_nhan", name: "nuoc_rua_chen", text: "cho_chen_dia_ly_tach_noi", more: "xem_chi_tiet_nuoc_rua_chen" },
  { line: "rua-thuc-pham", image: "/img/tach/rua-thuc-pham-1.webp", alt: "chai_nuoc_rua_thuc_pham_nanozyme", name: "nuoc_rua_thuc_pham", text: "ngam_rua_rau_cu_trai_cay", more: "xem_chi_tiet_nuoc_rua_thuc" },
] as const;

export type LineCopy = { text: string; points?: string[] };

/* Hai dòng sản phẩm đặt cạnh nhau, dùng ở trang chủ và trang Sản phẩm */
export function ProductLines({ heading: Heading, copy, className = "" }: { heading: "h2" | "h3"; copy?: LineCopy[]; className?: string }) {
  const t = useTranslations("site");
  return (
    <section className={`grid grid-cols-2 px-0 pt-0 max-[701px]:grid-cols-[minmax(0,1fr)] ${className}`}>
      {LINES.map((l, i) => (
        <article key={l.line} id={l.line} className="group">
          <Link className="block overflow-hidden" href={productPage(l.line)} tabIndex={-1} aria-hidden="true">
            <img className="tach aspect-[1/1.12] h-auto w-full" src={l.image} alt={t(l.alt)} width={900} height={1200} loading="lazy" />
          </Link>
          <div className={`grid justify-items-start gap-3.5 pt-8 max-[701px]:px-(--le) max-[701px]:pt-6 max-[701px]:pb-[52px] max-[701px]:group-last:pb-0 ${i === 0 ? "pr-[5vw] pl-(--le)" : "pr-(--le) pl-[clamp(20px,3vw,48px)]"}`}>
            <Heading className="text-[clamp(23px,2vw,28px)]">{t(l.name)}</Heading>
            <p>{copy?.[i].text ?? t(l.text)}</p>
            {copy?.[i].points && (
              <ul className="mb-2 grid gap-2">
                {copy[i].points.map((point) => (
                  <li key={point} className="relative pl-[30px] before:absolute before:top-[.42em] before:left-[3px] before:h-2 before:w-[15px] before:-rotate-45 before:border-0 before:border-b-[3px] before:border-l-[3px] before:border-solid before:border-cam before:content-['']">{point}</li>
                ))}
              </ul>
            )}
            <div className="nut">
              <Link className="btn" href="/lien-he" data-chon={orderField(l.line)}>{t("dat_chai_nay")}</Link>
              <Link className="chu-link" href={productPage(l.line)} aria-label={t(l.more)}>{t("xem_chi_tiet")}</Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
