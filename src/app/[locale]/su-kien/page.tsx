import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { NextSaturday } from "@/components/NextSaturday";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("su_kien"), t("phien_cho_xanh_thu_bay_hang"));
}

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <section id="su-kien" className="pt-[clamp(40px,5vw,72px)]">
          <h1>
            {t("gap_enzylight_ngoai_doi")}
          </h1>
          <div className="mx-0 mt-[clamp(28px,3.4vw,48px)] mb-9">
            <article className="grid grid-cols-[minmax(150px,250px)_minmax(0,1fr)] items-center gap-x-[5vw] gap-y-2 border-0 border-t border-solid border-ke py-[30px] last:border-b max-[621px]:grid-cols-[minmax(0,1fr)]">
              <NextSaturday />
              <div>
                <h3 className="mb-2">
                  {t("phien_cho_xanh_an_giang")}
                </h3>
                <p>
                  {t("thu_bay_hang_tuan_tai_gian")}
                </p>
              </div>
            </article>
            <article className="grid grid-cols-[minmax(150px,250px)_minmax(0,1fr)] items-center gap-x-[5vw] gap-y-2 border-0 border-t border-solid border-ke py-[30px] last:border-b max-[621px]:grid-cols-[minmax(0,1fr)]">
              <p className="font-semibold text-chu">
                <b className="block text-[clamp(50px,5.6vw,84px)] leading-[1.05] tracking-[-.03em] text-la">
                  {"15"}
                </b>
                <span>
                  {t("nguoi_moi_buoi")}
                </span>
              </p>
              <div>
                <h3 className="mb-2">
                  {t("workshop_rua_thuc_pham_dung_cach")}
                </h3>
                <p>
                  {t("moi_thang_mot_buoi_thuc_hanh")}
                </p>
              </div>
            </article>
            <article className="grid grid-cols-[minmax(150px,250px)_minmax(0,1fr)] items-center gap-x-[5vw] gap-y-2 border-0 border-t border-solid border-ke py-[30px] last:border-b max-[621px]:grid-cols-[minmax(0,1fr)]">
              <p className="font-semibold text-chu">
                <b className="block text-[clamp(50px,5.6vw,84px)] leading-[1.05] tracking-[-.03em] text-la">
                  {"45"}
                </b>
                <span>
                  {t("phut_tan_noi")}
                </span>
              </p>
              <div>
                <h3 className="mb-2">
                  {t("moi_enzylight_toi_cho_ban")}
                </h3>
                <p>
                  {t("cho_cho_truong_hoc_bep_an")}
                </p>
              </div>
            </article>
          </div>
          <Link className="btn" href="/lien-he" data-loai="Mời sự kiện">
            {t("gui_loi_moi")}
          </Link>
        </section>
        <section className="pt-0">
          <h2>
            {t("tu_cho_phien_toi_gian_bep")}
          </h2>
          <ul className="mx-0 my-8 grid grid-cols-2 gap-x-[clamp(16px,2.4vw,36px)] gap-y-8 max-[621px]:grid-cols-[minmax(0,1fr)]">
            <li>
              <figure className="m-0">
                <img className="aspect-[3/2] h-auto w-full rounded-[10px] object-cover" src="/img/su-kien-1.webp" alt={t("quay_trai_cay_nhieu_mau_voi")} width={1024} height={673} loading="lazy" />
                <figcaption className="mt-3 font-semibold">
                  {t("quay_trai_cay_o_cho")}
                </figcaption>
              </figure>
            </li>
            <li>
              <figure className="m-0">
                <img className="aspect-[3/2] h-auto w-full rounded-[10px] object-cover" src="/img/su-kien-2.webp" alt={t("sot_ot_chuong_xanh_vang_do")} width={1024} height={683} loading="lazy" />
                <figcaption className="mt-3 font-semibold">
                  {t("rau_cu_tuoi_trong_ngay")}
                </figcaption>
              </figure>
            </li>
            <li>
              <figure className="m-0">
                <img className="aspect-[3/2] h-auto w-full rounded-[10px] object-cover" src="/img/su-kien-3.webp" alt={t("nguoi_deo_tap_de_dang_tron")} width={1024} height={683} loading="lazy" />
                <figcaption className="mt-3 font-semibold">
                  {t("lop_hoc_trong_bep")}
                </figcaption>
              </figure>
            </li>
            <li>
              <figure className="m-0">
                <img className="aspect-[3/2] h-auto w-full rounded-[10px] object-cover" src="/img/su-kien-4.webp" alt={t("cam_va_quyt_xep_day_sap")} width={1024} height={768} loading="lazy" />
                <figcaption className="mt-3 font-semibold">
                  {t("trai_ho_cam_chanh_nguyen_lieu")}
                </figcaption>
              </figure>
            </li>
          </ul>
          <p className="max-w-[60em] text-[15px]">
            {t("anh_minh_hoa_khong_chup_tai")}
            <a href="https://creativecommons.org/licenses/by/2.0/">
              {t("cc_by_2_0")}
            </a>
            {t("citrus_fruit_cua_mikecogh")}
            <a href="https://creativecommons.org/licenses/by-sa/2.0/">
              {t("cc_by_sa_2_0")}
            </a>
            {")."}
          </p>
        </section>
      </main>
    </div>
  );
}
