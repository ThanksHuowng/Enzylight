import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleGrid } from "@/components/ArticleCard";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const t = await getTranslations({ locale: (await params).locale, namespace: "site" });
  return pageMetadata(t("bai_viet"), t("meo_rua_chen_ngam_rau_cu"));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("site");
  const articles = await getArticles(locale);
  return (
    <div className="trang-con">
      <main id="noi-dung">
        <section className="px-(--le) pt-[clamp(40px,5vw,72px)] pb-[clamp(64px,8vw,120px)]">
          <h1 className="mb-4">{t("bai_viet")}</h1>
          <p>{t("meo_rua_trong_bep_va_chuyen")}</p>
          <ArticleGrid className="mt-10" articles={articles} heading="h2" />
        </section>
      </main>
    </div>
  );
}
