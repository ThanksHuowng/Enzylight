import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { Differences } from "@/components/Differences";
import { ProductLines } from "@/components/ProductLines";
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
        <section className="grid gap-5 pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,5vw,64px)]">
          <h1 className="max-w-[15em]">
            {t("nanozyme_lam_sach_bang_enzyme_trai")}
          </h1>
          <p className="text-[clamp(17px,1.4vw,20px)]">
            {t("hai_dong_san_pham_cung_mot")}
          </p>
        </section>
        <ProductLines heading="h2" className="pb-[clamp(56px,7vw,104px)]" />
        <Differences title={t("hai_dong_khac_nhau_o_dau")} rows={[[t("rua_chen_dia_noi_chao"), t("dong_rua_chen")], [t("ngam_rau_cu_qua_truoc_khi"), t("dong_rua_thuc_pham")], [t("khu_tanh_ca_thit_song"), t("ca_hai")], [t("lau_ban_bep_thot_go"), t("dong_rua_chen_pha_loang")]]} />
      </main>
    </div>
  );
}
