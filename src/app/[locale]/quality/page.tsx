import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { QUALITY_DATA } from "@/data/pages/editorial-pages-2";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPageView } from "@/components/sections/EditorialPageView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = QUALITY_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/quality", title: d.seoTitle, description: d.seoDescription });
}

export default async function QualityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  return (
    <EditorialPageView
      data={QUALITY_DATA[appLocale]}
      image="/images/brand/about-sourcing.webp"
      imageAlt="Quality verification and batch documentation"
      ctaLabel={tCommon("downloadDocs")}
      secondaryCtaLabel={tCommon("backToProducts")}
    />
  );
}
