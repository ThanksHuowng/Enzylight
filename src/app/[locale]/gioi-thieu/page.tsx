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
        <section className="grid gap-5 pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,5vw,64px)]">
          <h1 className="max-w-[15em]">
            {t("chung_toi_lam_enzyme_sach_tai")}
          </h1>
          <p className="text-[clamp(17px,1.4vw,20px)]">
            {t("cong_ty_tnhh_tmdv_quoc_te")}
          </p>
        </section>
        <section id="nguon-goc" className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-x-[7vw] gap-y-10 pt-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
          <img className="aspect-[1/1.14] h-auto w-full rounded-tr-[clamp(60px,9vw,140px)] object-cover object-[50%_0]" src="/img/rua-chen-4.webp" alt={t("chai_nanozyme_nhan_giay_kraft_tren")} width={896} height={1200} />
          <div>
            <h2 className="mb-8">
              {t("vo_cam_chanh_tac_mien_tay")}
            </h2>
            <ol className="m-0 list-none p-0">
              <li className="border-0 border-t border-solid border-ke py-5 text-phu">
                <b className="text-la">
                  {t("gom_vo")}
                </b>
                {" "}
                {t("tu_vua_trai_cay_trong_vung")}
              </li>
              <li className="border-0 border-t border-solid border-ke py-5 text-phu">
                <b className="text-la">
                  {t("u_thanh_enzyme")}
                </b>
                {" "}
                {t("tai_xuong_o_an_chau_an")}
              </li>
              <li className="border-0 border-t border-solid border-ke py-5 text-phu">
                <b className="text-la">
                  {t("loc_va_pha")}
                </b>
                {" "}
                {t("theo_cong_thuc_boc_tach_dau")}
              </li>
              <li className="border-0 border-t border-solid border-ke py-5 text-phu">
                <b className="text-la">
                  {t("kiem_tra_tung_me")}
                </b>
                {" "}
                {t("ve_do_ph_va_kha_nang")}
              </li>
            </ol>
          </div>
        </section>
        <section className="grid grid-cols-2 gap-x-[7vw] gap-y-12 pt-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
          <div>
            <h2 className="mb-[18px] text-[clamp(26px,2.6vw,38px)]">
              {t("xuong_o_an_chau")}
            </h2>
            <p>
              {t("xuong_dat_tai_239_le_loi")}
            </p>
          </div>
          <div>
            <h2 className="mb-[18px] text-[clamp(26px,2.6vw,38px)]">
              {t("nguoi_mua_nanozyme")}
            </h2>
            <p>
              {t("nguoi_mua_nanozyme_thuong_la_nguoi")}
            </p>
          </div>
        </section>
        <section className="grid justify-items-start gap-[clamp(28px,3.4vw,44px)] bg-dam text-white">
          <h2>
            {t("bon_cam_ket_chung_toi_ghi")}
          </h2>
          <ul className="grid w-full grid-cols-2 gap-x-[7vw] gap-y-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
            <li className="border-0 border-t border-solid border-[rgba(255,255,255,.28)] py-[26px]">
              <h3 className="mb-2 text-white">
                {t("huu_co_vi_sinh_minh_bach")}
              </h3>
              <p className="text-[#dbe8d9]">
                {t("thanh_phan_in_du_tren_nhan")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-[rgba(255,255,255,.28)] py-[26px]">
              <h3 className="mb-2 text-white">
                {t("an_toan_cho_suc_khoe")}
              </h3>
              <p className="text-[#dbe8d9]">
                {t("dung_duoc_tren_be_mat_tiep")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-[rgba(255,255,255,.28)] py-[26px]">
              <h3 className="mb-2 text-white">
                {t("phan_huy_sinh_hoc")}
              </h3>
              <p className="text-[#dbe8d9]">
                {t("lam_tu_enzyme_vo_trai_cay")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-[rgba(255,255,255,.28)] py-[26px]">
              <h3 className="mb-2 text-white">
                {t("khong_tay_rua_cong_nghiep")}
              </h3>
              <p className="text-[#dbe8d9]">
                {t("khong_dung_chat_tay_cong_nghiep")}
              </p>
            </li>
          </ul>
        </section>
        <section className="grid justify-items-start gap-[clamp(28px,3.4vw,44px)]">
          <div className="grid gap-5">
            <h2>
              {t("dich_vu_thuong_hieu_xanh_cho")}
            </h2>
            <p className="text-[clamp(17px,1.4vw,20px)]">
              {t("doi_ngu_noi_dung_cua_cong")}
            </p>
          </div>
          <ul className="grid w-full grid-cols-2 gap-x-[7vw] gap-y-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
            <li className="border-0 border-t border-solid border-ke py-[26px]">
              <h3 className="mb-2 text-la">
                {t("nghien_cuu_tu_khoa_va_noi")}
              </h3>
              <p>
                {t("tim_dung_cau_nguoi_noi_tro")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-ke py-[26px]">
              <h3 className="mb-2 text-la">
                {t("toi_uu_trang_san_pham_va")}
              </h3>
              <p>
                {t("sap_lai_anh_thanh_phan_cach")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-ke py-[26px]">
              <h3 className="mb-2 text-la">
                {t("uy_tin_thuong_hieu_va_lien")}
              </h3>
              <p>
                {t("dat_thuong_hieu_vao_cac_trang")}
              </p>
            </li>
            <li className="border-0 border-t border-solid border-ke py-[26px]">
              <h3 className="mb-2 text-la">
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
