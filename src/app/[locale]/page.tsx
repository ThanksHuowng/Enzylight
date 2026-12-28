import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { DishWipe } from "@/components/DishWipe";
import { HeroSwitch } from "@/components/HeroSwitch";
import { ProductStrip } from "@/components/ProductStrip";
import { BothBottles } from "@/components/BothBottles";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("enzylight_nuoc_rua_enzyme"), t("nanozyme_by_enzylight_nuoc_rua_chen"));
}

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <main id="noi-dung">
      <HeroSwitch />
      <section className="so-lieu" aria-label={t("nanozyme_qua_vai_con_so")}>
        <ul>
          <li>
            <b>
              {t("1_lan_bom")}
            </b>
            <span>
              {t("rua_khoang_muoi_chen_dia")}
            </span>
          </li>
          <li>
            <b>
              {t("3_phut")}
            </b>
            <span>
              {t("ngam_rau_la_roi_trang_sach")}
            </span>
          </li>
          <li>
            <b>
              {t("340ml")}
            </b>
            <span>
              {t("moi_chai_co_san_voi_bom")}
            </span>
          </li>
          <li>
            <b>
              {t("an_giang")}
            </b>
            <span>
              {t("u_tu_vo_cam_chanh_tac")}
            </span>
          </li>
        </ul>
      </section>
      <DishWipe />
      <section className="sp-dau">
        <h2>
          {t("hai_chai_du_cho_ca_can")}
        </h2>
      </section>
      <section className="sp">
        <article id="rua-chen">
          <Link href="/nuoc-rua-chen" tabIndex={-1} aria-hidden="true">
            <img className="tach" src="/img/tach/rua-chen-6.webp" alt={t("chai_nuoc_rua_chen_nanozyme_nhan")} width={900} height={1200} loading="lazy" />
          </Link>
          <div className="sp-chu">
            <h3>
              {t("nuoc_rua_chen")}
            </h3>
            <p>
              {t("cho_chen_dia_ly_tach_noi")}
            </p>
            <ul className="duoc">
              <li>
                {t("it_bot_nen_trang_nhanh_do")}
              </li>
              <li>
                {t("khong_de_lai_mang_tron_tren")}
              </li>
              <li>
                {t("chi_co_mui_tinh_dau_vo")}
              </li>
            </ul>
            <div className="nut">
              <Link className="btn" href="/lien-he" data-chon="sl1">
                {t("dat_chai_nay")}
              </Link>
              <Link className="chu-link" href="/nuoc-rua-chen" aria-label={t("xem_chi_tiet_nuoc_rua_chen")}>
                {t("xem_chi_tiet")}
              </Link>
            </div>
          </div>
        </article>
        <article id="rua-thuc-pham">
          <Link href="/nuoc-rua-thuc-pham" tabIndex={-1} aria-hidden="true">
            <img className="tach" src="/img/tach/rua-thuc-pham-1.webp" alt={t("chai_nuoc_rua_thuc_pham_nanozyme")} width={900} height={1200} loading="lazy" />
          </Link>
          <div className="sp-chu">
            <h3>
              {t("nuoc_rua_thuc_pham")}
            </h3>
            <p>
              {t("cho_rau_la_cu_qua_trai")}
            </p>
            <ul className="duoc">
              <li>
                {t("rau_la_ngam_3_phut_cu")}
              </li>
              <li>
                {t("khu_mui_tanh_cua_ca_va")}
              </li>
              <li>
                {t("khong_de_lai_vi_la_sau")}
              </li>
            </ul>
            <div className="nut">
              <Link className="btn" href="/lien-he" data-chon="sl2">
                {t("dat_chai_nay")}
              </Link>
              <Link className="chu-link" href="/nuoc-rua-thuc-pham" aria-label={t("xem_chi_tiet_nuoc_rua_thuc")}>
                {t("xem_chi_tiet")}
              </Link>
            </div>
          </div>
        </article>
      </section>
      <section className="ba">
        <img src="/img/rua-chen-4.webp" alt={t("chai_nanozyme_nhan_giay_nau_tren")} width={896} height={1200} loading="lazy" />
        <div>
          <h2>
            {t("ba_dieu_ban_thay_ngay_tu")}
          </h2>
          <ul>
            <li>
              <h3>
                {t("boc_tach_dau_mo")}
              </h3>
              <p>
                {t("enzyme_cat_lop_dau_bam_tren")}
              </p>
            </li>
            <li>
              <h3>
                {t("khu_mui_tanh")}
              </h3>
              <p>
                {t("sach_mui_ca_thit_song_tren")}
              </p>
            </li>
            <li>
              <h3>
                {t("diu_voi_da_tay")}
              </h3>
              <p>
                {t("khong_kiem_manh_nen_diu_tay")}
              </p>
            </li>
          </ul>
        </div>
      </section>
      <ProductStrip />
      <section className="di">
        <ul>
          <li>
            <Link href="/cach-dung">
              <h3>
                {t("cach_dung")}
              </h3>
              <p>
                {t("chon_mon_can_rua_de_biet")}
              </p>
              <svg className="net" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </li>
          <li>
            <Link href="/gioi-thieu">
              <h3>
                {t("gioi_thieu")}
              </h3>
              <p>
                {t("tu_vo_cam_chanh_tac_mien")}
              </p>
              <svg className="net" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </li>
          <li>
            <Link href="/su-kien">
              <h3>
                {t("su_kien")}
              </h3>
              <p>
                {t("phien_cho_xanh_thu_bay_va")}
              </p>
              <svg className="net" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </Link>
          </li>
        </ul>
      </section>
      <section className="bai" id="bai-viet">
        <div className="nhan-dau">
          <div>
            <h2>
              {t("bai_viet")}
            </h2>
            <p>
              {t("meo_rua_trong_bep_va_chuyen")}
            </p>
          </div>
          <Link className="chu-link" href="/bai-viet">
            {t("xem_tat_ca_bai_viet")}
          </Link>
        </div>
        <ul className="the-bai">
          <li>
            <Link href="/bai-viet/ngam-rau">
              <img src="/img/rua-thuc-pham-5.webp" alt={t("chai_nuoc_rua_thuc_pham_nanozyme_2")} width={896} height={1200} loading="lazy" />
              <h3>
                {t("ngam_rua_rau_cu_thit_ca")}
              </h3>
              <p>
                {t("rau_la_ngam_3_phut_cu_2")}
              </p>
            </Link>
          </li>
          <li>
            <Link href="/bai-viet/noi-dau-mo">
              <img src="/img/rua-chen-3.webp" alt={t("chai_nuoc_rua_chen_nanozyme_nhan_2")} width={896} height={1200} loading="lazy" />
              <h3>
                {t("rua_noi_chao_nhieu_dau_ma")}
              </h3>
              <p>
                {t("de_enzyme_tham_khoang_ba_muoi")}
              </p>
            </Link>
          </li>
          <li>
            <Link href="/bai-viet/vo-cam">
              <img src="/img/rua-chen-2.webp" alt={t("chai_nuoc_rua_chen_nanozyme_tren")} width={896} height={1200} loading="lazy" />
              <h3>
                {t("tu_vo_cam_chanh_tac_toi")}
              </h3>
              <p>
                {t("vo_trai_cay_mien_tay_di")}
              </p>
            </Link>
          </li>
        </ul>
      </section>
      <BothBottles title={t("ruoc_ca_hai_chai_ve_bep")} text={t("mot_chai_cho_chen_dia_mot")} secondHref="https://zalo.me/0919506676" secondLabel={t("nhan_zalo_tu_van")} primaryLabel={t("dat_hang")} />
    </main>
  );
}
