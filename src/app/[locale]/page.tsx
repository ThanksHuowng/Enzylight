import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { cache, use } from "react";
import { ArticleGrid } from "@/components/ArticleCard";
import { ProductLines } from "@/components/ProductLines";
import { getArticles, getProducts } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { DishWipe } from "@/components/DishWipe";
import { HeroSwitch } from "@/components/HeroSwitch";
import { ProductStrip } from "@/components/ProductStrip";
import { BothBottles } from "@/components/BothBottles";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("enzylight_nuoc_rua_enzyme"), t("nanozyme_by_enzylight_nuoc_rua_chen"));
}

const load = cache((locale: string) => Promise.all([getProducts(locale), getArticles(locale)]));

const STATS = [["1_lan_bom", "rua_khoang_muoi_chen_dia"], ["3_phut", "ngam_rau_la_roi_trang_sach"], ["340ml", "moi_chai_co_san_voi_bom"], ["an_giang", "u_tu_vo_cam_chanh_tac"]] as const;
const REASONS = [["boc_tach_dau_mo", "enzyme_cat_lop_dau_bam_tren"], ["khu_mui_tanh", "sach_mui_ca_thit_song_tren"], ["diu_voi_da_tay", "khong_kiem_manh_nen_diu_tay"]] as const;
const PAGES = [["/cach-dung", "cach_dung", "chon_mon_can_rua_de_biet"], ["/gioi-thieu", "gioi_thieu", "tu_vo_cam_chanh_tac_mien"], ["/su-kien", "su_kien", "phien_cho_xanh_thu_bay_va"]] as const;

export const dynamic = "force-dynamic";

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");
  const [products, articles] = use(load(locale));

  return (
    <main id="noi-dung">
      <HeroSwitch />
        <section className="px-(--le) py-[clamp(32px,3.6vw,52px)]" aria-label={t("nanozyme_qua_vai_con_so")}>
          <ul className="grid grid-cols-[repeat(4,auto)] justify-between gap-x-8 gap-y-6 max-[701px]:grid-cols-[repeat(2,minmax(0,1fr))]">
            {STATS.map(([value, text]) => (
              <li key={value}>
                <b className="block text-[clamp(26px,2.6vw,38px)] leading-[1.2] tracking-[-.015em] text-la">{t(value)}</b>
                <span className="mt-1.5 block text-phu">{t(text)}</span>
              </li>
            ))}
          </ul>
        </section>
      <DishWipe />
        <section className="px-(--le) pt-[clamp(64px,8vw,120px)] pb-[clamp(32px,4vw,56px)]">
          <h2>{t("hai_chai_du_cho_ca_can")}</h2>
        </section>
        <ProductLines heading="h3" copy={[{ text: t("cho_chen_dia_ly_tach_noi"), points: [t("it_bot_nen_trang_nhanh_do"), t("khong_de_lai_mang_tron_tren"), t("chi_co_mui_tinh_dau_vo")] }, { text: t("cho_rau_la_cu_qua_trai"), points: [t("rau_la_ngam_3_phut_cu"), t("khu_mui_tanh_cua_ca_va"), t("khong_de_lai_vi_la_sau")] }]} />
        <section className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-[7vw] px-(--le) py-[clamp(72px,10vw,150px)] max-[701px]:grid-cols-[minmax(0,1fr)] max-[701px]:gap-10">
          <img className="aspect-[1/1.14] h-auto w-full rounded-tr-[clamp(60px,9vw,140px)] object-cover object-[50%_0]" src="/img/rua-chen-4.webp" alt={t("chai_nanozyme_nhan_giay_nau_tren")} width={896} height={1200} loading="lazy" />
          <div>
            <h2 className="mb-9">{t("ba_dieu_ban_thay_ngay_tu")}</h2>
            <ul>
              {REASONS.map(([head, text]) => (
                <li key={head} className="border-0 border-t border-solid border-ke py-[26px]">
                  <h3 className="mb-2 text-la">{t(head)}</h3>
                  <p>{t(text)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      <ProductStrip products={products} />
        <section className="px-(--le) py-[clamp(64px,8vw,120px)]">
          <ul>
            {PAGES.map(([href, title, text]) => (
              <li key={href} className="last:[&>a]:border-b">
                <Link className="group grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_32px] items-center gap-x-8 gap-y-2 border-0 border-t border-solid border-ke py-[30px] no-underline max-[701px]:grid-cols-[minmax(0,1fr)_28px]" href={href}>
                  <h3 className="text-[clamp(26px,2.8vw,40px)] group-hover:text-la">{t(title)}</h3>
                  <p className="max-[701px]:row-start-2">{t(text)}</p>
                  <svg className="net w-8 text-la transition-transform duration-200 group-hover:translate-x-1.5 max-[701px]:w-7" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className="px-(--le) pt-0 pb-[clamp(64px,8vw,120px)]" id="bai-viet">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-9">
            <div><h2>{t("bai_viet")}</h2><p className="mt-3">{t("meo_rua_trong_bep_va_chuyen")}</p></div>
            <Link className="chu-link" href="/bai-viet">{t("xem_tat_ca_bai_viet")}</Link>
          </div>
          <ArticleGrid articles={articles.slice(0, 3)} heading="h3" />
        </section>
      <BothBottles title={t("ruoc_ca_hai_chai_ve_bep")} text={t("mot_chai_cho_chen_dia_mot")} secondHref="https://zalo.me/0919506676" secondLabel={t("nhan_zalo_tu_van")} primaryLabel={t("dat_hang")} />
    </main>
  );
}
