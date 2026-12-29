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

const STEPS = [["gom_vo", "tu_vua_trai_cay_trong_vung"], ["u_thanh_enzyme", "tai_xuong_o_an_chau_an"], ["loc_va_pha", "theo_cong_thuc_boc_tach_dau"], ["kiem_tra_tung_me", "ve_do_ph_va_kha_nang"]] as const;
const FACTS = [["dia_chi", "239_le_loi_hoa_phu_3"], ["gio_mo_cua", "thu_hai_den_thu_bay_7g30"], ["nguyen_lieu", "vo_cam_chanh_tac_tu_vua"], ["kiem_tra", "do_ph_va_kha_nang_khu"], ["mua_hang", "tai_xuong_giao_trong_tinh_gui"], ["phien_cho_xanh", "thu_bay_hang_tuan_co_cham"]] as const;
// số lẻ đứng bên trái ảnh, số chẵn đứng bên phải
const PROMISES = [["huu_co_vi_sinh_minh_bach", "thanh_phan_in_du_tren_nhan"], ["an_toan_cho_suc_khoe", "dung_duoc_tren_be_mat_tiep"], ["phan_huy_sinh_hoc", "lam_tu_enzyme_vo_trai_cay"], ["khong_tay_rua_cong_nghiep", "khong_dung_chat_tay_cong_nghiep"]] as const;

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <section className="grid justify-items-center gap-5 pt-[clamp(28px,3.4vw,52px)] pb-[clamp(44px,5vw,72px)] text-center">
          <h1>
            {t("chung_toi_lam_enzyme_sach_tai")}
          </h1>
          <p className="max-w-[46em] text-[clamp(17px,1.4vw,20px)]">
            {t("cong_ty_tnhh_tmdv_quoc_te")}
          </p>
          <picture className="mt-[clamp(8px,1.4vw,20px)] w-full">
            <source media="(max-width:700px)" srcSet="/img/hang-chai-nho.webp" width={900} height={760} />
            <img className="h-auto w-full rounded-[10px_10px_clamp(60px,9vw,140px)_10px] bg-[linear-gradient(#edf4ea,#dce9d8)]" src="/img/hang-chai.webp" alt={t("cac_mau_chai_nanozyme_dung_thanh")} width={2000} height={800} />
          </picture>
        </section>
        <section id="nguon-goc" className="grid gap-[clamp(24px,2.6vw,36px)] pt-0">
          <h2>
            {t("vo_cam_chanh_tac_mien_tay")}
          </h2>
          <ol className="m-0 grid list-none grid-cols-4 gap-x-[clamp(20px,2.6vw,40px)] gap-y-0 p-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
            {STEPS.map(([head, text]) => (
              <li key={head} className="border-0 border-t-2 border-solid border-la py-5"><b className="mb-1.5 block text-[19px] text-la">{t(head)}</b> {t(text)}</li>
            ))}
          </ol>
        </section>
        <section id="xuong" className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-x-[7vw] gap-y-10 pt-0 max-[821px]:grid-cols-[minmax(0,1fr)]">
          <div className="grid justify-items-start gap-[22px]">
            <h2>
              {t("xuong_o_an_chau")}
            </h2>
            <p>
              {t("vo_trai_cay_duoc_u_loc")}
            </p>
            <div className="nut">
              <a className="btn" href="tel:0919506676">{t("goi_0919_506_676")}</a>
              <Link className="chu-link" href="/lien-he">{t("dat_hang")}</Link>
            </div>
          </div>
          <dl className="m-0">
            {FACTS.map(([term, value]) => (
              <div key={term} className="grid grid-cols-[150px_minmax(0,1fr)] gap-x-6 gap-y-1 border-0 border-t border-solid border-ke py-[18px] last:border-b max-[621px]:grid-cols-[minmax(0,1fr)] max-[621px]:py-3.5">
                <dt className="text-phu">{t(term)}</dt>
                <dd className="m-0 font-bold">{t(value)}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="grid gap-[clamp(24px,3vw,40px)] bg-dam py-[clamp(56px,6vw,88px)] text-white">
          <h2 className="text-center max-[821px]:text-left">
            {t("bon_cam_ket_chung_toi_ghi")}
          </h2>
          <img className="col-start-1 row-start-2 h-auto w-[clamp(260px,29vw,400px)] justify-self-center [filter:drop-shadow(0_20px_22px_rgba(0,0,0,.28))] max-[821px]:w-[min(300px,78vw)]" src="/img/cam-chanh-tac.webp" alt={t("cam_bo_doi_chanh_va_tac")} width={900} height={939} loading="lazy" />
          <ul className="col-start-1 row-start-2 grid auto-rows-[1fr] grid-cols-2 gap-x-[clamp(300px,32vw,440px)] gap-y-[clamp(36px,5vw,72px)] self-center max-[821px]:row-start-3 max-[821px]:auto-rows-auto max-[821px]:grid-cols-[minmax(0,1fr)] max-[821px]:gap-0">
            {PROMISES.map(([head, text], i) => (
              <li key={head} className={`self-start max-[821px]:border-0 max-[821px]:border-t max-[821px]:border-solid max-[821px]:border-[rgba(255,255,255,.28)] max-[821px]:py-5 ${i % 2 ? "" : "text-right max-[821px]:text-left"}`}>
                <h3 className="mb-2.5 text-white">{t(head)}</h3>
                <p className={`max-w-[21em] text-[#dbe8d9] max-[821px]:max-w-none ${i % 2 ? "" : "ml-auto max-[821px]:ml-0"}`}>{t(text)}</p>
              </li>
            ))}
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
