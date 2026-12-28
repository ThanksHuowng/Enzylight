import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleGrid } from "@/components/ArticleCard";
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
        <article className="mx-auto my-0 max-w-[760px] px-5 pt-[clamp(24px,3vw,40px)] pb-[clamp(56px,7vw,96px)]">
          <Link className="chu-link" href="/bai-viet">{t("tat_ca_bai_viet")}</Link>
          <h1 className="mx-0 mt-2 mb-7 text-[clamp(34px,4.2vw,56px)]">{a.title}</h1>
          <img className="aspect-[16/10] h-auto w-full rounded-[10px_10px_10px_clamp(60px,9vw,120px)] object-cover object-[50%_45%]" src={a.image} alt={a.imageAlt} width={896} height={1200} />
          <p className="mt-7 max-w-none text-[20px] leading-[1.7] text-chu">{a.lead}</p>
          {a.body.map((b, i) => (b.startsWith("## ") ? <h2 key={i} className="mx-0 mt-9 mb-2.5 text-[clamp(23px,2vw,28px)]">{b.slice(3)}</h2> : <p key={i} className="max-w-none text-[18px] leading-[1.7]">{b}</p>))}
          <div className="nut mt-9">
            {a.links.map((c) => <Link key={c.href + c.label} className={c.className} href={c.href} data-chon={c.order ?? undefined}>{c.label}</Link>)}
          </div>
        </article>
        {related.length > 0 && (
          <section className="px-(--le) pt-0 pb-[clamp(64px,8vw,120px)]">
            <h2 className="mb-7">{t("doc_them")}</h2>
            <ArticleGrid articles={related} heading="h3" columns={2} />
          </section>
        )}
      </main>
    </div>
  );
}
