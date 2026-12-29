import { getTranslations, setRequestLocale } from "next-intl/server";
import { Differences } from "@/components/Differences";
import { ProductFilter } from "@/components/ProductFilter";
import { getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("phan_loai_san_pham"), t("san_pham_nanozyme_chia_theo_loai"));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("site");
  const products = await getProducts(locale);
  return (
    <main id="noi-dung" className="phan-loai">
      <ProductFilter products={products} />
      <Differences className="px-(--le) py-[clamp(56px,7vw,104px)]" title={t("hai_dong_khac_nhau_o_dau")} rows={[[t("rua_chen_dia_noi_chao"), t("dong_rua_chen")], [t("ngam_rau_cu_qua_truoc_khi"), t("dong_rua_thuc_pham")], [t("khu_tanh_ca_thit_song"), t("ca_hai")], [t("lau_ban_bep_thot_go"), t("dong_rua_chen_pha_loang")]]} />
    </main>
  );
}
