import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link } from "@/i18n/navigation";
import { LINES } from "@/lib/lines";
import { formatPrice, orderField, Product, productPage } from "@/lib/products";

// các mẫu hiện ở mục nổi bật: loại-số mẫu, đổi mẫu thì sửa ở đây
const FEATURED = ["rua-chen-2", "rua-thuc-pham-2", "rua-chen-3", "rua-thuc-pham-3"];

/* Mục sản phẩm ở trang chủ: mỗi loại một ô lớn, bên dưới là các sản phẩm nổi bật */
export function ProductGrid({ products }: { products: Product[] }) {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const locale = useLocale();
  const list = getPathname({ href: "/thu-vien-anh", locale });
  const featured = FEATURED.flatMap((id) => products.filter((p) => `${p.line}-${p.n}` === id));

  return (
    <section className="px-(--le) pt-[clamp(48px,5vw,72px)]" id="san-pham">
      <h2>{t("san_pham_cua_enzylight")}</h2>
      <ul className="mt-6 grid grid-cols-2 gap-6 max-[701px]:grid-cols-[minmax(0,1fr)] max-[701px]:gap-3.5">
        {LINES.map((l) => (
          <li key={l.line}>
            <a className="grid h-60 grid-cols-[minmax(0,1fr)_40%] items-center overflow-hidden rounded-[10px] bg-linear-to-b from-[#edf4ea] to-[#dce9d8] pl-8 no-underline max-[701px]:h-[170px] max-[701px]:pl-5" href={`${list}#loai-${l.line}`}>
              <div>
                <h3>{t(l.name)}</h3>
                <p className="mt-1.5 mb-2.5">{ui("productCount", { n: products.filter((p) => p.line === l.line).length })}</p>
                <span className="font-bold text-la underline underline-offset-[6px]">{t("xem_loai_nay")}</span>
              </div>
              <img className="h-60 w-full object-contain max-[701px]:h-[170px]" src={l.image} alt="" width={900} height={1200} loading="lazy" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-12 mb-5 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <h3>{t("san_pham_noi_bat")}</h3>
        <Link className="chu-link" href="/thu-vien-anh">{t("xem_tat_ca_san_pham")}</Link>
      </div>
      <ul className="grid grid-cols-4 gap-x-6 gap-y-9 max-[941px]:grid-cols-2 max-[701px]:gap-x-3.5 max-[701px]:gap-y-7">
        {featured.map((p) => (
          <li key={`${p.line}-${p.n}`} className="grid grid-rows-[1fr_auto_auto] gap-2">
            <a className="grid content-start gap-3.5 no-underline hover:text-la" href={`${getPathname({ href: productPage(p.line), locale })}#mau-${p.n}`}>
              <img className="tach aspect-[1/1.05] h-auto w-full rounded-[10px]" src={p.image} alt={p.alt} width={900} height={1200} loading="lazy" />
              <h4 className="m-0 text-[17px] leading-[1.4] font-semibold">{p.name}</h4>
            </a>
            <p>{p.price === null ? t("gia_dang_cap_nhat") : formatPrice(p.price)}</p>
            <Link className="btn" href="/lien-he" data-chon={orderField(p.line)} aria-label={ui("orderName", { name: p.name })}>{t("dat_hang")}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
