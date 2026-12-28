import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/content";

export function ArticleCard({ article: a, heading: Heading }: { article: Article; heading: "h2" | "h3" }) {
  return (
    <li>
      <Link href={`/bai-viet/${a.slug}`}>
        <img src={a.image} alt={a.imageAlt} width={896} height={1200} loading="lazy" />
        <Heading>{a.title}</Heading>
        <p>{a.summary}</p>
      </Link>
    </li>
  );
}
