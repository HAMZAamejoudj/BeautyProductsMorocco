import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import {
  ALL_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { getArticlesForProduct } from "@/data/articles";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { SITE_CONFIG, buildLocalizedUrl } from "@/lib/site-config";
import { ProductDetailHeroClient } from "@/components/products/ProductDetailClient";
import { ProductCard } from "@/components/products/ProductCard";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

import { PRODUCT_SECTION_LABELS as SECTION_LABELS } from "@/data/products/section-labels";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ALL_PRODUCTS.map((product) => ({
      locale,
      slug: product.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const appLocale = locale as AppLocale;
  const content = product.locales[appLocale];

  return buildPageMetadata({
    locale: appLocale,
    path: `/products/${product.slug}`,
    title: content.seoTitle,
    description: content.seoDescription,
    image: product.images[0] || "/images/brand/og-image.png",
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const content = product.locales[appLocale];
  const labels = SECTION_LABELS[appLocale];
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });

  const primaryCat = getCategoryBySlug(product.primaryCategory);
  const categoryName = primaryCat?.locales[appLocale].name || "";
  const relatedProducts = getRelatedProducts(product);
  const relatedArticles = getArticlesForProduct(product.relatedArticleSlugs);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: labels.home, url: buildLocalizedUrl(appLocale, "/") },
    { name: labels.products, url: buildLocalizedUrl(appLocale, "/products") },
    {
      name: categoryName,
      url: buildLocalizedUrl(appLocale, `/categories/${product.primaryCategory}`),
    },
    {
      name: content.name,
      url: buildLocalizedUrl(appLocale, `/products/${product.slug}`),
    },
  ]);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: content.name,
    description: content.shortDescription,
    sku: product.skuPrefix,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    category: categoryName,
    ...(product.hasAuthenticPhoto && product.images[0]
      ? { image: `${SITE_CONFIG.canonicalOrigin}${product.images[0]}` }
      : {}),
  };

  const faqJsonLd = buildFaqJsonLd(content.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* 01 — Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#696B64]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#394B40]">
                {labels.home}
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/products" className="hover:text-[#394B40]">
                {labels.products}
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href={`/categories/${product.primaryCategory}`}
                className="hover:text-[#394B40]"
              >
                {categoryName}
              </Link>
            </li>
            <li>/</li>
            <li className="font-semibold text-[#292B28]">{content.name}</li>
          </ol>
        </nav>

        {/* 02 — Product Hero */}
        <ProductDetailHeroClient
          product={product}
          locale={appLocale}
          categoryName={categoryName}
          labels={{
            addToQuote: tCommon("addToQuote"),
            addedToQuote: tCommon("addedToQuote"),
            requestQuote: tCommon("requestQuote"),
            requestSample: tCommon("requestSample"),
            photoPending: tCommon("photoPending"),
            selectPackaging: labels.selectPackaging,
            selectFormat: labels.selectFormat,
            presentation: labels.presentation,
            appearance: labels.appearance,
            handling: labels.handling,
            intendedUse: labels.intendedUse,
            packaging: labels.packaging,
            documentation: labels.documentation,
          }}
        />

        {/* Sticky Local Section Nav */}
        <div className="sticky top-[72px] z-30 mt-10 overflow-x-auto border-y border-[#DED8CE] bg-[#F5EEE6]/95 py-3 backdrop-blur-sm">
          <div className="flex min-w-max items-center gap-5 text-xs font-semibold text-[#696B64]">
            <a href="#overview" className="hover:text-[#394B40]">{labels.navOverview}</a>
            <a href="#specs" className="hover:text-[#394B40]">{labels.navSpecs}</a>
            <a href="#applications" className="hover:text-[#394B40]">{labels.navApps}</a>
            <a href="#formats" className="hover:text-[#394B40]">{labels.navFormats}</a>
            <a href="#quality" className="hover:text-[#394B40]">{labels.navQuality}</a>
            <a href="#wholesale" className="hover:text-[#394B40]">{labels.navWholesale}</a>
            <a href="#safety" className="hover:text-[#394B40]">{labels.navSafety}</a>
            <a href="#faq" className="hover:text-[#394B40]">{labels.navFaq}</a>
          </div>
        </div>

        {/* 03 — Detailed Product Overview */}
        <section id="overview" className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="heading-section text-[#292B28]">
              {labels.overviewTitle}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#696B64]">
              {content.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#DED8CE] bg-white p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AE7862]">
                {labels.originLabel}
              </h3>
              <p className="mt-1.5 text-sm text-[#292B28]">
                {content.originAndIdentity}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DED8CE] bg-white p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AE7862]">
                {labels.compositionLabel}
              </h3>
              <p className="mt-1.5 text-sm text-[#292B28]">
                {content.compositionAndGrade}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DED8CE] bg-white p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AE7862]">
                {labels.extractionLabel}
              </h3>
              <p className="mt-1.5 text-sm text-[#292B28]">
                {content.extractionOrPreparation}
              </p>
            </div>
          </div>
        </section>

        {/* 04 — Technical Specifications */}
        <section id="specs" className="mt-14">
          <h2 className="heading-section text-[#292B28]">{labels.specsTitle}</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#DED8CE] bg-white">
            <table className="w-full text-start text-sm">
              <tbody>
                {content.specs.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i % 2 === 0 ? "bg-white" : "bg-[#FAF6F0]"}
                  >
                    <th className="w-1/3 px-5 py-3.5 text-start font-semibold text-[#292B28]">
                      {row.label}
                    </th>
                    <td className="px-5 py-3.5 text-[#696B64]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 05 and 06 — Cosmetic Applications and Verified Characteristics */}
        <section id="applications" className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="heading-section text-[#292B28]">{labels.appsTitle}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {content.cosmeticApplications.map((app) => (
                <div
                  key={app.title}
                  className="rounded-2xl border border-[#DED8CE] bg-white p-5"
                >
                  <h3 className="text-base font-semibold text-[#292B28]">
                    {app.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#696B64]">
                    {app.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold text-[#292B28]">
              {labels.characteristicsTitle}
            </h2>
            <ul className="mt-6 space-y-3 rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-6">
              {content.characteristicsAndBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#292B28]">
                  <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 07 and 08 — Formats/Packaging and Quality/Documentation */}
        <section id="formats" className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#DED8CE] bg-white p-7">
            <div className="flex items-center gap-2.5 text-[#153B24]">
              <Image
                src="/images/icons/cosmetics-set.webp"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <h2 className="text-xl font-semibold text-[#292B28]">
                {labels.formatsTitle}
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#696B64]">
              {content.formatsAndPackaging.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AE7862]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="quality" className="rounded-2xl border border-[#DED8CE] bg-white p-7">
            <div className="flex items-center gap-2.5 text-[#153B24]">
              <Image
                src="/images/icons/quality-docs.webp"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <h2 className="text-xl font-semibold text-[#292B28]">
                {labels.qualityTitle}
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#696B64]">
              {content.qualityAndDocumentation.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#394B40]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Format Comparison Table (Blue Nila Powder vs Stone) */}
        {content.formatOptions && content.formatOptions.length > 0 && (
          <section className="mt-10 overflow-x-auto rounded-2xl border border-[#DED8CE] bg-white p-6">
            <div className="grid gap-6 md:grid-cols-2">
              {content.formatOptions.map((fmt) => (
                <div
                  key={fmt.id}
                  className="rounded-xl border border-[#DED8CE] bg-[#FAF6F0] p-5"
                >
                  <h3 className="text-lg font-semibold text-[#292B28]">
                    {fmt.name}
                  </h3>
                  <dl className="mt-3 space-y-2 text-xs text-[#696B64]">
                    <div><strong className="text-[#292B28]">{labels.presentation}:</strong> {fmt.presentation}</div>
                    <div><strong className="text-[#292B28]">{labels.appearance}:</strong> {fmt.appearance}</div>
                    <div><strong className="text-[#292B28]">{labels.handling}:</strong> {fmt.handling}</div>
                    <div><strong className="text-[#292B28]">{labels.intendedUse}:</strong> {fmt.intendedUse}</div>
                    <div><strong className="text-[#292B28]">{labels.packaging}:</strong> {fmt.packaging}</div>
                    <div><strong className="text-[#292B28]">{labels.documentation}:</strong> {fmt.documentation}</div>
                  </dl>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 09 and 10 — Wholesale and Private Label */}
        <section id="wholesale" className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-7">
            <h2 className="text-xl font-semibold text-[#292B28]">
              {labels.wholesaleTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#696B64]">
              {content.wholesalePurchasing.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-7">
            <h2 className="text-xl font-semibold text-[#292B28]">
              {labels.privateLabelTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#696B64]">
              {content.privateLabelOptions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11 — Usage, Precautions and Storage */}
        <section id="safety" className="mt-8 rounded-2xl border border-[#AE7862]/40 bg-white p-7">
          <div className="flex items-center gap-2 text-[#AE7862]">
            <ShieldAlert className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-[#292B28]">
              {labels.usageTitle}
            </h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-[#292B28]">
            {content.usageAndPrecautions.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
          <p className="mt-4 border-t border-[#DED8CE] pt-4 text-sm text-[#696B64]">
            <strong className="text-[#292B28]">{labels.storageLabel}: </strong>
            {content.storageGuidelines}
          </p>
        </section>

        {/* 12 — Product FAQ */}
        <section id="faq" className="mt-14">
          <h2 className="heading-section text-[#292B28]">{labels.faqTitle}</h2>
          <div className="mt-6">
            <FaqAccordion items={content.faqs} />
          </div>
        </section>

        {/* 13 — Complementary Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="heading-section text-[#292B28]">
              {labels.relatedProductsTitle}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((rel) => {
                const relCat = getCategoryBySlug(rel.primaryCategory);
                return (
                  <ProductCard
                    key={rel.slug}
                    product={rel}
                    locale={appLocale}
                    categoryName={relCat?.locales[appLocale].name || ""}
                    labels={{
                      viewDetails: tCommon("viewDetails"),
                      addToQuote: tCommon("addToQuote"),
                      addedToQuote: tCommon("addedToQuote"),
                      photoPending: tCommon("photoPending"),
                    }}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* 14 — Related Educational Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16">
            <h2 className="heading-section text-[#292B28]">
              {labels.relatedArticlesTitle}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/blog/${art.slug}`}
                  className="rounded-2xl border border-[#DED8CE] bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <p className="text-xs font-semibold text-[#AE7862]">
                    {art.locales[appLocale].categoryLabel}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#292B28]">
                    {art.locales[appLocale].title}
                  </h3>
                  <p className="mt-2 text-sm text-[#696B64]">
                    {art.locales[appLocale].excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 15 — Final Commercial CTA */}
        <section className="mt-16 rounded-3xl bg-[#394B40] px-6 py-12 text-center text-[#FAF6F0] sm:px-12">
          <h2 className="heading-section text-white">{labels.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#DED8CE]">
            {labels.ctaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/request-quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#C09E68] px-7 py-3.5 text-sm font-semibold text-[#292B28] hover:bg-[#d2b17c]"
            >
              <span>{tCommon("requestQuote")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:border-white"
            >
              {tCommon("backToProducts")}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
