import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const TITLES: Record<AppLocale, string> = {
  en: "Terms and Conditions",
  fr: "Conditions Générales",
  ar: "الشروط والأحكام",
  es: "Términos y Condiciones",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  return buildPageMetadata({
    locale: appLocale,
    path: "/terms",
    title: `${TITLES[appLocale]} | ${SITE_CONFIG.brandName}`,
    description: `${TITLES[appLocale]} for ${SITE_CONFIG.brandName}.`,
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="heading-page text-[#292B28]">{TITLES[appLocale]}</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-[#DED8CE] bg-white p-8 text-base leading-relaxed text-[#696B64]">
        <p>
          All product descriptions, specifications, and packaging options published on {SITE_CONFIG.brandName} are provided for B2B commercial inquiry and formulation reference. Final pricing, Incoterms, minimum order quantities, lead times, and batch Certificates of Analysis (COA) are confirmed in formal written proforma invoices issued by our Marrakech export desk.
        </p>
        <p>
          Buyers are responsible for verifying destination-country cosmetic registration, INCI labeling, and colourant compliance prior to retail distribution.
        </p>
      </div>
    </section>
  );
}
