import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { BENEFITS_DATA } from "@/data/pages/benefits";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPageView } from "@/components/sections/EditorialPageView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = BENEFITS_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/benefits", title: d.seoTitle, description: d.seoDescription });
}

export default async function BenefitsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  return (
    <EditorialPageView
      data={BENEFITS_DATA[appLocale]}
      image="/images/categories/botanical-prickly-pear.webp"
      imageAlt="Benefits of Moroccan cosmetic ingredients"
      ctaLabel={tCommon("requestQuote")}
      secondaryCtaLabel={tCommon("backToProducts")}
    />
  );
}
