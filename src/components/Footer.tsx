import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("site");
  return (
    <footer>
      <div className="ft">
        <div>
          <div className="ft-cty">
            <img src="/img/logo.png" alt={t("enzylight")} width={153} height={120} loading="lazy" />
            <div>
              <h2>
                {t("cong_ty_tnhh_tmdv_quoc_te_2")}
              </h2>
              <p>
                {t("cong_nghe_sach_vi_suc_khoe")}
              </p>
            </div>
          </div>
          <p>
            {t("239_le_loi_hoa_phu_3")}
          </p>
          <a className="ft-so" href="tel:0919506676">
            {t("hotline_0919_506_676")}
          </a>
        </div>
        <nav aria-label={t("menu_chan_trang")}>
          <h3>
            {t("danh_muc")}
          </h3>
          <Link href="/nuoc-rua-chen">
            {t("nuoc_rua_chen")}
          </Link>
          <Link href="/nuoc-rua-thuc-pham">
            {t("nuoc_rua_thuc_pham")}
          </Link>
          <Link href="/cach-dung">
            {t("cach_dung")}
          </Link>
          <Link href="/gioi-thieu">
            {t("gioi_thieu")}
          </Link>
          <Link href="/bai-viet">
            {t("bai_viet")}
          </Link>
          <Link href="/su-kien">
            {t("su_kien")}
          </Link>
          <Link href="/lien-he">
            {t("dat_hang")}
          </Link>
        </nav>
        <div className="ft-goi">
          <h3>
            {t("lien_he")}
          </h3>
          <p>
            {t("lien_he_enzylight_de_duoc_tu")}
          </p>
          <Link className="btn sang" href="/lien-he">
            {t("dat_hang")}
          </Link>
        </div>
      </div>
      <div className="ft-cuoi">
        <p>
          {t("2026_cong_ty_tnhh_tmdv_quoc")}
        </p>
      </div>
    </footer>
  );
}
