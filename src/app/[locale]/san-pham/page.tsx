import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("san_pham"), t("hai_dong_nanozyme_nuoc_rua_chen"));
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
            {t("nanozyme_lam_sach_bang_enzyme_trai")}
          </h1>
          <p>
            {t("hai_dong_san_pham_cung_mot")}
          </p>
        </section>
        <section className="sp">
          <article id="rua-chen">
            <Link href="/nuoc-rua-chen" tabIndex={-1} aria-hidden="true">
              <img className="tach" src="/img/tach/rua-chen-6.webp" alt={t("chai_nuoc_rua_chen_nanozyme_nhan")} width={900} height={1200} loading="lazy" />
            </Link>
            <div className="sp-chu">
              <h2>
                {t("nuoc_rua_chen")}
              </h2>
              <p>
                {t("cho_chen_dia_ly_tach_noi")}
              </p>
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
              <h2>
                {t("nuoc_rua_thuc_pham")}
              </h2>
              <p>
                {t("ngam_rua_rau_cu_trai_cay")}
              </p>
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
        <section className="khac">
          <h2>
            {t("hai_dong_khac_nhau_o_dau")}
          </h2>
          <dl>
            <div>
              <dt>
                {t("rua_chen_dia_noi_chao")}
              </dt>
              <dd>
                {t("dong_rua_chen")}
              </dd>
            </div>
            <div>
              <dt>
                {t("ngam_rau_cu_qua_truoc_khi")}
              </dt>
              <dd>
                {t("dong_rua_thuc_pham")}
              </dd>
            </div>
            <div>
              <dt>
                {t("khu_tanh_ca_thit_song")}
              </dt>
              <dd>
                {t("ca_hai")}
              </dd>
            </div>
            <div>
              <dt>
                {t("lau_ban_bep_thot_go")}
              </dt>
              <dd>
                {t("dong_rua_chen_pha_loang")}
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
