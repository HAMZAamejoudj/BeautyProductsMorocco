import type { Metadata } from "next";
import { LOCALE_LABELS, routing, type AppLocale } from "@/i18n/routing";
import { SITE_CONFIG, buildLocalizedUrl } from "@/lib/site-config";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/brand/og-image.png",
  type = "website",
  noIndex = false,
}: {
  locale: AppLocale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}): Metadata {
  const canonical = buildLocalizedUrl(locale, path);
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = buildLocalizedUrl(loc, path);
  }
  languages["x-default"] = buildLocalizedUrl(routing.defaultLocale, path);

  const absoluteImage = image.startsWith("http")
    ? image
    : `${SITE_CONFIG.canonicalOrigin}${image.startsWith("/") ? image : `/${image}`}`;

  const shouldNoIndex = noIndex || !SITE_CONFIG.allowIndexing;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      locale: LOCALE_LABELS[locale].ogLocale,
      type,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.legalAffiliatedBrand,
    url: SITE_CONFIG.canonicalOrigin,
    logo: `${SITE_CONFIG.canonicalOrigin}/images/brand/logo-horizontal.webp`,
    email: SITE_CONFIG.contact.email,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lot 377 N°3/6 Sidi Ghanem Zone Industrielle",
      addressLocality: "Marrakesh",
      postalCode: "40110",
      addressCountry: "MA",
    },
    sameAs: [
      SITE_CONFIG.socials.affiliatedUrl,
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.tiktok,
    ],
  };
}

export function buildWebSiteJsonLd(locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: buildLocalizedUrl(locale, "/"),
    inLanguage: locale,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
