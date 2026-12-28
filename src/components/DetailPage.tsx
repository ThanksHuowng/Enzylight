import { useTranslations } from "next-intl";
import { BothBottles } from "@/components/BothBottles";
import { ProductDetail } from "@/components/ProductDetail";
import detail from "@/content/detail.json";
import { Line } from "@/lib/products";

/* Khung chung cho hai trang chi tiết, nội dung nằm ở src/content/detail.json */
export function DetailPage({ slug }: { slug: keyof typeof detail }) {
  const t = useTranslations("site");
  const d = detail[slug];
  const line = slug.replace("nuoc-", "") as Line;

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <ProductDetail line={line} order={d.order} initial={d.initial} heading={t(d.heading)} intro={t(d.intro)} bullets={d.bullets.map((k) => t(k))} specs={d.specs.map((row) => row.map((k) => t(k)))} />

        <section className="dung bang">
          <h2>{t(d.howTitle)}</h2>
          <ol>{d.steps.map(([head, text]) => <li key={head}><b>{t(head)}</b>{t(text)}</li>)}</ol>
        </section>

        <section className="bep">
          <img src={d.uses.src} alt={t(d.uses.alt)} width={896} height={1200} loading="lazy" />
          <div>
            <h2>{t(d.uses.title)}</h2>
            <ul>{d.uses.items.map(([head, text]) => <li key={head}><h3>{t(head)}</h3><p>{t(text)}</p></li>)}</ul>
          </div>
        </section>

        <section className="khac">
          <h2>{t(d.diffTitle)}</h2>
          <dl>{d.diff.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>)}</dl>
        </section>

        <BothBottles title={t(d.both.title)} text={t(d.both.text)} primaryLabel={t(d.both.primary)} secondLabel={t(d.both.second)} secondHref={d.both.href} />
      </main>
    </div>
  );
}
