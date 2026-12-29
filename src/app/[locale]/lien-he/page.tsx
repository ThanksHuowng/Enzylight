import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { pageMetadata } from "@/lib/metadata";
import { OrderForm } from "@/components/OrderForm";

const point = "-mt-px grid cursor-pointer content-start gap-2 border-0 border-t-3 border-solid border-transparent pt-6 pb-7 text-phu transition-[border-color] duration-150 max-[1001px]:gap-1 max-[1001px]:pt-3.5 max-[1001px]:pb-4 [&:hover>b]:text-la";
const pointTitle = "text-[clamp(20px,1.7vw,24px)] leading-tight text-chu";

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
        <section id="dat-hang" className="group grid grid-cols-2 items-start gap-x-[6vw] gap-y-10 pt-[clamp(40px,5vw,72px)] max-[821px]:grid-cols-[minmax(0,1fr)] max-[821px]:gap-y-[22px]">
          {/* điện thoại: form lên trước phần gọi, nhắn Zalo */}
          <div className="grid justify-items-start gap-[22px] max-[821px]:contents">
            <h1 className="max-w-[11em] text-[clamp(38px,4.6vw,72px)] leading-[1.12]">
              {t("dat_hang_hoac_lam_dai_ly")}
            </h1>
            <p className="text-[clamp(17px,1.4vw,20px)]">
              {t("danh_cho_gia_dinh_cua_hang")}
            </p>
            {/* hai nhu cầu: bấm vào là chọn luôn trong form, việc đang chọn có vạch xanh phía trên */}
            <div className="mt-2 grid w-full grid-cols-2 gap-x-8 gap-y-0 border-x-0 border-y border-solid border-ke max-[1001px]:grid-cols-[minmax(0,1fr)]">
              <label htmlFor="l1" className={`${point} group-has-[#l1:checked]:border-la`}>
                <b className={`${pointTitle} group-has-[#l1:checked]:text-la`}>{t("mua_le")}</b>
                <span>{t("mua_tai_xuong_giao_trong_tinh")}</span>
              </label>
              <label htmlFor="l2" className={`${point} group-has-[#l2:checked]:border-la group-has-[#l1:checked]:max-[1001px]:border-ke`}>
                <b className={`${pointTitle} group-has-[#l2:checked]:text-la`}>{t("dang_ky_lam_dai_ly")}</b>
                <span>{t("co_bang_gia_rieng_cho_cua")}</span>
              </label>
            </div>
            <div className="grid justify-items-start gap-3 max-[821px]:order-1 max-[821px]:mt-5">
              <p className="text-[18px] text-chu">
                <b>{t("can_tu_van_nhanh_goi_hotline")}</b>{" "}
                <a className="text-[22px] font-bold whitespace-nowrap text-la no-underline" href="tel:0919506676">0919.506.676</a>
              </p>
              <p>
                {t("thu_hai_den_thu_bay_7g30")}
                <br />
                {t("239_le_loi_hoa_phu_3")}
              </p>
              <a className="chu-link" href="https://zalo.me/0919506676" target="_blank" rel="noopener">{t("nhan_zalo")}</a>
            </div>
          </div>
          <OrderForm />
        </section>
      </main>
    </div>
  );
}
