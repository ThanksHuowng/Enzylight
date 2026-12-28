import { useTranslations } from "next-intl";
import { BothBottles } from "@/components/BothBottles";
import { Differences } from "@/components/Differences";
import { ProductDetail } from "@/components/ProductDetail";
import detail from "@/content/detail.json";
import { Product } from "@/lib/products";

/* Khung chung cho hai trang chi tiết, nội dung nằm ở src/content/detail.json */
export function DetailPage({ slug, bottles }: { slug: keyof typeof detail; bottles: Product[] }) {
  const t = useTranslations("site");
  const d = detail[slug];

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <ProductDetail bottles={bottles} order={d.order} initial={d.initial} heading={t(d.heading)} intro={t(d.intro)} bullets={d.bullets.map((k) => t(k))} specs={d.specs.map((row) => row.map((k) => t(k)))} />

        <section className="bg-dam text-white">
          <h2 className="mb-9">{t(d.howTitle)}</h2>
          <ol className="m-0 grid list-none grid-cols-3 gap-x-[clamp(24px,4vw,64px)] gap-y-8 p-0 max-[821px]:grid-cols-[minmax(0,1fr)] max-[821px]:gap-0">
            {d.steps.map(([head, text]) => (
              <li key={head} className="border-0 border-t border-solid border-[rgba(255,255,255,.28)] pt-6 text-[#dbe8d9] max-[821px]:py-[22px]">
                <b className="mb-2.5 block text-[clamp(26px,2.6vw,38px)] leading-[1.2] tracking-[-.015em] text-white">{t(head)}</b>{t(text)}
              </li>
            ))}
          </ol>
        </section>

        <section className="grid grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] items-center gap-x-[7vw] gap-y-10 max-[821px]:grid-cols-[minmax(0,1fr)]">
          <img className="aspect-[1/1.14] h-auto w-full rounded-tr-[clamp(60px,9vw,140px)] object-cover object-[50%_0]" src={d.uses.src} alt={t(d.uses.alt)} width={896} height={1200} loading="lazy" />
          <div>
            <h2 className="mb-8">{t(d.uses.title)}</h2>
            <ul>{d.uses.items.map(([head, text]) => <li key={head} className="border-0 border-t border-solid border-ke py-5"><h3 className="mb-1.5 text-la">{t(head)}</h3><p>{t(text)}</p></li>)}</ul>
          </div>
        </section>

        <Differences className="pt-0" title={t(d.diffTitle)} rows={d.diff.map((row) => row.map((k) => t(k)))} />

        <BothBottles title={t(d.both.title)} text={t(d.both.text)} primaryLabel={t(d.both.primary)} secondLabel={t(d.both.second)} secondHref={d.both.href} />
      </main>
    </div>
  );
}
