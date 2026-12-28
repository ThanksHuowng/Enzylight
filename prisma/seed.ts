// Nạp dữ liệu ban đầu từ các file trong src/content. Chạy lại không ghi đè những gì đã sửa.
import "dotenv/config";
import articles from "../src/content/articles.json";
import products from "../src/content/products.json";
import en from "../messages/en.json";
import vi from "../messages/vi.json";
import { prisma } from "../src/lib/db";

type Key = keyof typeof vi.site;
const V = (k: string) => vi.site[k as Key];
const E = (k: string) => en.site[k as Key];

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { line_number: { line: p.line, number: p.n } },
      update: {},
      create: {
        line: p.line, number: p.n,
        nameVi: V(p.name), nameEn: E(p.name), altVi: V(p.alt), altEn: E(p.alt),
        image: `/img/tach/${p.line}-${p.n}.webp`,
        keywords: p.keywords, dishes: p.dishes.join(","),
      },
    });
  }
  for (const [position, a] of articles.entries()) {
    const body = (t: (k: string) => string) => a.blocks.map((b) => (b.type === "h2" ? `## ${t(b.text)}` : t(b.text))).join("\n\n");
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: {},
      create: {
        slug: a.slug, position,
        titleVi: V(a.title), titleEn: E(a.title),
        summaryVi: V(a.summary), summaryEn: E(a.summary),
        leadVi: V(a.lead), leadEn: E(a.lead),
        bodyVi: body(V), bodyEn: body(E),
        image: a.image.src, imageAltVi: V(a.image.alt), imageAltEn: E(a.image.alt),
        links: a.cta.map((c) => ({ labelVi: V(c.label), labelEn: E(c.label), href: c.href, className: c.className, order: c.order })),
      },
    });
  }
  console.log(`Sản phẩm: ${await prisma.product.count()}, bài viết: ${await prisma.article.count()}`);
}

main().finally(() => prisma.$disconnect());
