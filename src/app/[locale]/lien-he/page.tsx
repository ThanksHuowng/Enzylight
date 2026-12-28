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
        <section id="dat-hang" className="grid grid-cols-2 items-start gap-x-[6vw] gap-y-10 pt-[clamp(40px,5vw,72px)] max-[821px]:grid-cols-[minmax(0,1fr)]">
          <div className="grid justify-items-start gap-[22px]">
            <h1 className="text-[clamp(36px,4.4vw,62px)]">
              {t("lien_he_enzylight_de_duoc_tu")}
            </h1>
            <p>
              {t("dai_ly_nhan_don_tu_hai")}
            </p>
            <a className="text-[clamp(36px,4.2vw,60px)] leading-[1.1] font-bold tracking-[-.02em] whitespace-nowrap text-la no-underline" href="tel:0919506676">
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
