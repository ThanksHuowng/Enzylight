import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const head = "mb-2.5 text-[16px] leading-[1.4] tracking-[0] text-white";
const item = "py-1.5 whitespace-nowrap no-underline hover:underline";

export function Footer() {
  const t = useTranslations("site");
  return (
    <footer className="bg-dam text-[16px] text-[#dbe8d9]">
      <div className="mx-(--le) grid grid-cols-[repeat(3,auto)] justify-between gap-x-12 gap-y-10 pt-[clamp(44px,4vw,60px)] pb-10 max-[941px]:grid-cols-[repeat(2,auto)] max-[701px]:grid-cols-[minmax(0,1fr)]">
        <div className="max-[941px]:col-span-full">
          <div className="mb-[18px] flex items-center gap-[18px] max-[1181px]:gap-3.5">
            <img src="/img/logo.png" className="h-[88px] w-28 shrink-0 rounded-xl bg-white object-contain p-2 max-[1181px]:h-[72px] max-[1181px]:w-[88px] max-[1181px]:p-1.5" alt={t("enzylight")} width={153} height={120} loading="lazy" />
            <div>
              <h2 className="max-w-[15em] text-[18px] leading-[1.4] tracking-[0] text-white max-[1181px]:text-[16px]">
                {t("cong_ty_tnhh_tmdv_quoc_te_2")}
              </h2>
              <p className="text-pretty text-inherit">
                {t("cong_nghe_sach_vi_suc_khoe")}
              </p>
            </div>
          </div>
          <p className="text-pretty text-inherit">
            {t("239_le_loi_hoa_phu_3")}
          </p>
          <a className="inline-flex min-h-9 items-center whitespace-nowrap no-underline hover:underline" href="tel:0919506676">
            {t("hotline_0919_506_676")}
          </a>
        </div>
        <nav className="grid grid-cols-[repeat(2,auto)] content-start gap-x-5 gap-y-0" aria-label={t("menu_chan_trang")}>
          <h3 className={`${head} col-span-full`}>
            {t("danh_muc")}
          </h3>
          <Link className={item} href="/nuoc-rua-chen">
            {t("nuoc_rua_chen")}
          </Link>
          <Link className={item} href="/nuoc-rua-thuc-pham">
            {t("nuoc_rua_thuc_pham")}
          </Link>
          <Link className={item} href="/cach-dung">
            {t("cach_dung")}
          </Link>
          <Link className={item} href="/gioi-thieu">
            {t("gioi_thieu")}
          </Link>
          <Link className={item} href="/bai-viet">
            {t("bai_viet")}
          </Link>
          <Link className={item} href="/su-kien">
            {t("su_kien")}
          </Link>
          <Link className={item} href="/lien-he">
            {t("dat_hang")}
          </Link>
        </nav>
        <div className="grid content-start justify-items-start">
          <h3 className={head}>
            {t("lien_he")}
          </h3>
          <p className="max-w-[14em] text-balance text-inherit">
            {t("lien_he_enzylight_de_duoc_tu")}
          </p>
          <Link className="btn sang mt-[18px] min-h-11 px-6" href="/lien-he">
            {t("dat_hang")}
          </Link>
        </div>
      </div>
      <div className="mx-(--le) flex flex-wrap justify-between gap-x-6 gap-y-2 border-0 border-t border-solid border-[rgba(255,255,255,.18)] pt-[18px] pr-20 pb-6 text-[14px]">
        <p className="text-pretty text-inherit">
          {t("2026_cong_ty_tnhh_tmdv_quoc")}
        </p>
      </div>
    </footer>
  );
}
