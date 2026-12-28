import { getTranslations, setRequestLocale } from "next-intl/server";
import { DetailPage } from "@/components/DetailPage";
import detail from "@/content/detail.json";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const t = await getTranslations({ locale: (await params).locale, namespace: "site" });
  return pageMetadata(t(detail["nuoc-rua-thuc-pham"].title), t(detail["nuoc-rua-thuc-pham"].desc));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  setRequestLocale((await params).locale);
  return <DetailPage slug="nuoc-rua-thuc-pham" />;
}
