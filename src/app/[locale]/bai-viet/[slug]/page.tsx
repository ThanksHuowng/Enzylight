import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleCard } from "@/components/ArticleCard";
import { Link } from "@/i18n/navigation";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/bai-viet/[slug]">) {
  const { locale, slug } = await params;
  const a = (await getArticles(locale)).find((x) => x.slug === slug);
  return a ? pageMetadata(a.title, a.lead) : {};
}

export default async function Page({ params }: PageProps<"/[locale]/bai-viet/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("site");
  const articles = await getArticles(locale);
  const at = articles.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const a = articles[at];
  // đọc thêm: hai bài kế tiếp trong danh sách
  const related = [1, 2].map((i) => articles[(at + i) % articles.length]).filter((x) => x.slug !== a.slug);

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <article className="doc">
          <Link className="chu-link" href="/bai-viet">{t("tat_ca_bai_viet")}</Link>
          <h1>{a.title}</h1>
          <img src={a.image} alt={a.imageAlt} width={896} height={1200} />
          <p className="mo-bai">{a.lead}</p>
          {a.body.map((b, i) => (b.startsWith("## ") ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>))}
          <div className="nut">
            {a.links.map((c) => <Link key={c.href + c.label} className={c.className} href={c.href} data-chon={c.order ?? undefined}>{c.label}</Link>)}
          </div>
        </article>
        {related.length > 0 && (
          <section className="bai doc-them">
            <h2>{t("doc_them")}</h2>
            <ul className="the-bai">{related.map((r) => <ArticleCard key={r.slug} article={r} heading="h3" />)}</ul>
          </section>
        )}
      </main>
    </div>
  );
}
