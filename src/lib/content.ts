import { prisma } from "@/lib/db";
import type { Line, Product } from "@/lib/products";

/* Đọc nội dung từ database, trả về đúng thứ tiếng đang xem */
const pick = (locale: string) => (vi: string, en: string) => (locale === "en" && en ? en : vi);

export async function getProducts(locale: string): Promise<Product[]> {
  const t = pick(locale);
  const rows = await prisma.product.findMany({ where: { published: true }, orderBy: [{ number: "asc" }, { line: "asc" }] });
  return rows.map((p) => ({
    line: p.line as Line,
    n: p.number,
    name: t(p.nameVi, p.nameEn),
    alt: t(p.altVi, p.altEn),
    image: p.image,
    keywords: p.keywords,
    dishes: p.dishes.split(",").filter(Boolean),
    price: p.price,
  }));
}

export type ArticleLink = { labelVi: string; labelEn: string; href: string; className: string; order: string | null };

export async function getArticles(locale: string) {
  const t = pick(locale);
  const rows = await prisma.article.findMany({ where: { published: true }, orderBy: [{ position: "asc" }, { id: "asc" }] });
  return rows.map((a) => ({
    slug: a.slug,
    title: t(a.titleVi, a.titleEn),
    summary: t(a.summaryVi, a.summaryEn),
    lead: t(a.leadVi, a.leadEn),
    body: t(a.bodyVi, a.bodyEn).replace(/\r/g, "").split(/\n{2,}/).map((s) => s.trim()).filter(Boolean),
    image: a.image,
    imageAlt: t(a.imageAltVi, a.imageAltEn),
    links: (a.links as ArticleLink[]).map((l) => ({ ...l, label: t(l.labelVi, l.labelEn) })),
  }));
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number];
