import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("gioi_thieu"), t("enzylight_u_vo_cam_chanh_tac"));
}

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <section className="dau">
          <h1>
            {t("chung_toi_lam_enzyme_sach_tai")}
          </h1>
          <p>
            {t("cong_ty_tnhh_tmdv_quoc_te")}
          </p>
        </section>
        <section className="goc" id="nguon-goc">
          <img src="/img/rua-chen-4.webp" alt={t("chai_nanozyme_nhan_giay_kraft_tren")} width={896} height={1200} />
          <div>
            <h2>
              {t("vo_cam_chanh_tac_mien_tay")}
            </h2>
            <ol>
              <li>
                <b>
                  {t("gom_vo")}
                </b>
                {" "}
                {t("tu_vua_trai_cay_trong_vung")}
              </li>
              <li>
                <b>
                  {t("u_thanh_enzyme")}
                </b>
                {" "}
                {t("tai_xuong_o_an_chau_an")}
              </li>
              <li>
                <b>
                  {t("loc_va_pha")}
                </b>
                {" "}
                {t("theo_cong_thuc_boc_tach_dau")}
              </li>
              <li>
                <b>
                  {t("kiem_tra_tung_me")}
                </b>
                {" "}
                {t("ve_do_ph_va_kha_nang")}
              </li>
            </ol>
          </div>
        </section>
        <section className="ke">
          <div>
            <h2>
              {t("xuong_o_an_chau")}
            </h2>
            <p>
              {t("xuong_dat_tai_239_le_loi")}
            </p>
          </div>
          <div>
            <h2>
              {t("nguoi_mua_nanozyme")}
            </h2>
            <p>
              {t("nguoi_mua_nanozyme_thuong_la_nguoi")}
            </p>
          </div>
        </section>
        <section className="cot bang">
          <h2>
            {t("bon_cam_ket_chung_toi_ghi")}
          </h2>
          <ul>
            <li>
              <h3>
                {t("huu_co_vi_sinh_minh_bach")}
              </h3>
              <p>
                {t("thanh_phan_in_du_tren_nhan")}
              </p>
            </li>
            <li>
              <h3>
                {t("an_toan_cho_suc_khoe")}
              </h3>
              <p>
                {t("dung_duoc_tren_be_mat_tiep")}
              </p>
            </li>
            <li>
              <h3>
                {t("phan_huy_sinh_hoc")}
              </h3>
              <p>
                {t("lam_tu_enzyme_vo_trai_cay")}
              </p>
            </li>
            <li>
              <h3>
                {t("khong_tay_rua_cong_nghiep")}
              </h3>
              <p>
                {t("khong_dung_chat_tay_cong_nghiep")}
              </p>
            </li>
          </ul>
        </section>
        <section className="cot">
          <div className="dau">
            <h2>
              {t("dich_vu_thuong_hieu_xanh_cho")}
            </h2>
            <p>
              {t("doi_ngu_noi_dung_cua_cong")}
            </p>
          </div>
          <ul>
            <li>
              <h3>
                {t("nghien_cuu_tu_khoa_va_noi")}
              </h3>
              <p>
                {t("tim_dung_cau_nguoi_noi_tro")}
              </p>
            </li>
            <li>
              <h3>
                {t("toi_uu_trang_san_pham_va")}
              </h3>
              <p>
                {t("sap_lai_anh_thanh_phan_cach")}
              </p>
            </li>
            <li>
              <h3>
                {t("uy_tin_thuong_hieu_va_lien")}
              </h3>
              <p>
                {t("dat_thuong_hieu_vao_cac_trang")}
              </p>
            </li>
            <li>
              <h3>
                {t("google_business_profile_va_local_seo")}
              </h3>
              <p>
                {t("dung_ho_so_doanh_nghiep_anh")}
              </p>
            </li>
          </ul>
          <Link className="btn" href="/lien-he" data-loai="Làm đại lý">
            {t("hoi_ve_dich_vu")}
          </Link>
        </section>
      </main>
    </div>
  );
}
