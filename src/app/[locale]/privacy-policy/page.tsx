import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

const TITLES: Record<AppLocale, string> = {
  en: "Privacy Policy",
  fr: "Politique de Confidentialité",
  ar: "سياسة الخصوصية",
  es: "Política de Privacidad",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  return buildPageMetadata({
    locale: appLocale,
    path: "/privacy-policy",
    title: `${TITLES[appLocale]} | ${SITE_CONFIG.brandName}`,
    description: `${TITLES[appLocale]} for ${SITE_CONFIG.brandName}.`,
  });
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="heading-page text-[#292B28]">{TITLES[appLocale]}</h1>
      <div className="mt-6 space-y-4 rounded-2xl border border-[#DED8CE] bg-white p-8 text-base leading-relaxed text-[#696B64]">
        <p>
          {SITE_CONFIG.brandName} (operated in affiliation with {SITE_CONFIG.legalAffiliatedBrand}, {SITE_CONFIG.contact.address}) collects business contact details submitted voluntarily through our Quotation and Contact forms solely to prepare commercial proposals, dispatch requested product documentation (COA, TDS, SDS), and coordinate sample or export shipments.
        </p>
        <p>
          We do not sell or rent buyer contact information to third parties. For data access or deletion requests, email{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-semibold text-[#394B40] underline">
            {SITE_CONFIG.contact.email}
          </a>.
        </p>
      </div>
    </section>
  );
}
