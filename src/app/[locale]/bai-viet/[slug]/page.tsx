import { use } from "react";
import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleCard } from "@/components/ArticleCard";
import articles from "@/content/articles.json";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/bai-viet/[slug]">) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMetadata(t(a.title), t(a.desc)) : {};
}

export default function Page({ params }: PageProps<"/[locale]/bai-viet/[slug]">) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <article className="doc">
          <Link className="chu-link" href="/bai-viet">{t("tat_ca_bai_viet")}</Link>
          <h1>{t(a.title)}</h1>
          <img src={a.image.src} alt={t(a.image.alt)} width={896} height={1200} />
          <p className="mo-bai">{t(a.lead)}</p>
          {a.blocks.map((b) => (b.type === "h2" ? <h2 key={b.text}>{t(b.text)}</h2> : <p key={b.text}>{t(b.text)}</p>))}
          <div className="nut">
            {a.cta.map((c) => <Link key={c.label} className={c.className} href={c.href} data-chon={c.order ?? undefined}>{t(c.label)}</Link>)}
          </div>
        </article>
        <section className="bai doc-them">
          <h2>{t("doc_them")}</h2>
          <ul className="the-bai">{a.related.map((s) => <ArticleCard key={s} slug={s} heading="h3" />)}</ul>
        </section>
      </main>
    </div>
  );
}
