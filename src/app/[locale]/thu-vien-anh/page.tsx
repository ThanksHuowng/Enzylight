import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductFilter } from "@/components/ProductFilter";
import { getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("phan_loai_san_pham"), t("san_pham_nanozyme_chia_theo_loai"));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const products = await getProducts(locale);
  return (
    <main id="noi-dung" className="phan-loai">
      <ProductFilter products={products} />
    </main>
  );
}
