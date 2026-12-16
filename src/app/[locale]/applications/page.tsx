import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { APPLICATIONS_DATA } from "@/data/pages/applications";
import { buildPageMetadata } from "@/lib/seo";
import { EditorialPageView } from "@/components/sections/EditorialPageView";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = APPLICATIONS_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/applications", title: d.seoTitle, description: d.seoDescription });
}

export default async function ApplicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  return (
    <EditorialPageView
      data={APPLICATIONS_DATA[appLocale]}
      image="/images/categories/botanical-argan.webp"
      imageAlt="Moroccan botanical applications"
      ctaLabel={tCommon("requestQuote")}
      secondaryCtaLabel={tCommon("backToProducts")}
    />
  );
}
