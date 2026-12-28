import { getTranslations, setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import { pageMetadata } from "@/lib/metadata";
import { UsageLookup } from "@/components/UsageLookup";
import { BottleCalculator } from "@/components/BottleCalculator";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  return pageMetadata(t("cach_dung"), t("chon_mon_can_rua_de_xem"));
}

export default function Page({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("site");

  return (
    <div className="trang-con">
      <main id="noi-dung">
        <UsageLookup />
        <BottleCalculator />
      </main>
    </div>
  );
}
