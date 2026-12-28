import { getTranslations, setRequestLocale } from "next-intl/server";
import { DetailPage } from "@/components/DetailPage";
import detail from "@/content/detail.json";
import { getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const t = await getTranslations({ locale: (await params).locale, namespace: "site" });
  return pageMetadata(t(detail["nuoc-rua-thuc-pham"].title), t(detail["nuoc-rua-thuc-pham"].desc));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const bottles = (await getProducts(locale)).filter((p) => p.line === "rua-thuc-pham");
  return <DetailPage slug="nuoc-rua-thuc-pham" bottles={bottles} />;
}
