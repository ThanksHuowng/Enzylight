import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/content";

/* Lưới thẻ bài viết: 3 cột, hoặc 2 cột ở mục "Đọc thêm" */
export function ArticleGrid({ articles, heading: Heading, columns = 3, className = "" }: { articles: Article[]; heading: "h2" | "h3"; columns?: 2 | 3; className?: string }) {
  return (
    <ul className={`grid gap-x-[clamp(16px,2.4vw,36px)] gap-y-10 max-[701px]:grid-cols-[minmax(0,1fr)] ${columns === 3 ? "grid-cols-3" : "grid-cols-2"} ${className}`}>
      {articles.map((a) => (
        <li key={a.slug}>
          <Link className="group grid gap-3 no-underline" href={`/bai-viet/${a.slug}`}>
            <img className="mb-1.5 aspect-[4/3] h-auto w-full rounded-[10px] object-cover object-[50%_45%]" src={a.image} alt={a.imageAlt} width={896} height={1200} loading="lazy" />
            <Heading className="text-[clamp(20px,1.7vw,24px)] leading-[1.35] group-hover:text-la">{a.title}</Heading>
            <p>{a.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
