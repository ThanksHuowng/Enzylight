import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { pageMetadata } from "@/lib/metadata";
import { OrderForm } from "@/components/OrderForm";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("dat_hang_lien_he"), t("dat_mua_le_lam_dai_ly"));
}

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <section className="dat" id="dat-hang">
          <div>
            <h1>
              {t("lien_he_enzylight_de_duoc_tu")}
            </h1>
            <p>
              {t("dai_ly_nhan_don_tu_hai")}
            </p>
            <a className="so-goi" href="tel:0919506676">
              {"0919.506.676"}
            </a>
            <p>
              {t("thu_hai_den_thu_bay_7g30")}
              <br />
              {t("239_le_loi_hoa_phu_3")}
            </p>
            <p>
              {t("ban_tai_xuong_giao_trong_tinh")}
            </p>
          </div>
          <OrderForm />
        </section>
      </main>
    </div>
  );
}
