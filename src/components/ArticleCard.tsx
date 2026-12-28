import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import articles from "@/content/articles.json";

export function ArticleCard({ slug, heading: Heading }: { slug: string; heading: "h2" | "h3" }) {
  const t = useTranslations("site");
  const a = articles.find((x) => x.slug === slug)!;
  return (
    <li>
      <Link href={`/bai-viet/${a.slug}`}>
        <img src={a.image.src} alt={t(a.cardAlt)} width={896} height={1200} loading="lazy" />
        <Heading>{t(a.title)}</Heading>
        <p>{t(a.summary)}</p>
      </Link>
    </li>
  );
}
