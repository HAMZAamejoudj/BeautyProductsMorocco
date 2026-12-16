import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { PRIVATE_LABEL_DATA } from "@/data/pages/private-label";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPageView } from "@/components/sections/EditorialPageView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = PRIVATE_LABEL_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/private-label", title: d.seoTitle, description: d.seoDescription });
}

export default async function PrivateLabelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  return (
    <EditorialPageView
      data={PRIVATE_LABEL_DATA[appLocale]}
      image="/images/packaging/private-label-argan.webp"
      imageAlt="Private label Moroccan beauty packaging"
      ctaLabel={tCommon("requestQuote")}
      secondaryCtaLabel={tCommon("backToProducts")}
    />
  );
}
