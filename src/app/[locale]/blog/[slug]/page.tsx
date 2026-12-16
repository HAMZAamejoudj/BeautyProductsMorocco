import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { getProductBySlug } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG, buildLocalizedUrl } from "@/lib/site-config";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ARTICLES.map((art) => ({
      locale,
      slug: art.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const art = getArticleBySlug(slug);
  if (!art) return {};
  const appLocale = locale as AppLocale;
  const loc = art.locales[appLocale];

  return buildPageMetadata({
    locale: appLocale,
    path: `/blog/${art.slug}`,
    title: loc.seoTitle,
    description: loc.seoDescription,
    image: art.image,
    type: "article",
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const art = getArticleBySlug(slug);
  if (!art) {
    notFound();
  }

  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const loc = art.locales[appLocale];
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  const tNav = await getTranslations({ locale: appLocale, namespace: "nav" });

  const relatedProducts = art.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: loc.title,
    description: loc.seoDescription,
    datePublished: art.publishedAt,
    image: `${SITE_CONFIG.canonicalOrigin}${art.image}`,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
    },
    mainEntityOfPage: buildLocalizedUrl(appLocale, `/blog/${art.slug}`),
  };

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: tNav("home"), url: buildLocalizedUrl(appLocale, "/") },
    { name: tNav("blog"), url: buildLocalizedUrl(appLocale, "/blog") },
    { name: loc.title, url: buildLocalizedUrl(appLocale, `/blog/${art.slug}`) },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#696B64]">
          <Link href="/" className="hover:text-[#394B40]">{tNav("home")}</Link> /{" "}
          <Link href="/blog" className="hover:text-[#394B40]">{tNav("blog")}</Link> /{" "}
          <span className="font-semibold text-[#292B28]">{loc.categoryLabel}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-wider text-[#AE7862]">
          {loc.categoryLabel} • {art.publishedAt} • {art.readTimeMinutes} {tCommon("minRead")}
        </p>
        <h1 className="heading-page mt-3 text-[#292B28]">{loc.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[#696B64]">{loc.excerpt}</p>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#DED8CE] bg-white">
          <Image src={art.image} alt={loc.title} fill priority sizes="(max-width: 900px) 100vw, 896px" className="object-cover" />
        </div>

        <div className="mt-10 space-y-8 rounded-3xl border border-[#DED8CE] bg-white p-7 sm:p-10">
          {loc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif text-2xl font-semibold text-[#292B28]">{sec.heading}</h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#696B64]">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          {loc.keyTakeaways.length > 0 && (
            <div className="rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#394B40]">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#292B28]">
                {loc.keyTakeaways.map((kt) => (
                  <li key={kt} className="flex items-start gap-2">
                    <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <h2 className="heading-section text-[#292B28]">{tNav("products")}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedProducts.map((p) => {
                const cat = getCategoryBySlug(p.primaryCategory);
                return (
                  <ProductCard
                    key={p.slug}
                    product={p}
                    locale={appLocale}
                    categoryName={cat?.locales[appLocale].name || ""}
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
      </article>
    </>
  );
}
