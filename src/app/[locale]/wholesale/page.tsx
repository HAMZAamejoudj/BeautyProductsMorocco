import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { WHOLESALE_DATA } from "@/data/pages/wholesale";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPageView } from "@/components/sections/EditorialPageView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = WHOLESALE_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/wholesale", title: d.seoTitle, description: d.seoDescription });
}

export default async function WholesalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  return (
    <EditorialPageView
      data={WHOLESALE_DATA[appLocale]}
      image="/images/brand/logistics.webp"
      imageAlt="Wholesale Moroccan beauty logistics"
      ctaLabel={tCommon("requestQuote")}
      secondaryCtaLabel={tCommon("backToProducts")}
    />
  );
}
