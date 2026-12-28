import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleCard } from "@/components/ArticleCard";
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
        <section className="bai">
          <h1>{t("bai_viet")}</h1>
          <p>{t("meo_rua_trong_bep_va_chuyen")}</p>
          <ul className="the-bai">{articles.map((a) => <ArticleCard key={a.slug} article={a} heading="h2" />)}</ul>
        </section>
      </main>
    </div>
  );
}
