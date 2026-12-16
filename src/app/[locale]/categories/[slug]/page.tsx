import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { buildLocalizedUrl } from "@/lib/site-config";
import { Link } from "@/i18n/navigation";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CATEGORIES.map((cat) => ({
      locale,
      slug: cat.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  const appLocale = locale as AppLocale;
  const loc = cat.locales[appLocale];

  return buildPageMetadata({
    locale: appLocale,
    path: `/categories/${cat.slug}`,
    title: loc.seoTitle,
    description: loc.seoDescription,
    image: cat.image,
  });
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    notFound();
  }

  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const loc = cat.locales[appLocale];
  const products = getProductsByCategory(cat.slug);
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });
  const tNav = await getTranslations({ locale: appLocale, namespace: "nav" });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: tNav("home"), url: buildLocalizedUrl(appLocale, "/") },
    { name: tNav("products"), url: buildLocalizedUrl(appLocale, "/products") },
    { name: loc.name, url: buildLocalizedUrl(appLocale, `/categories/${cat.slug}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#696B64]">
          <Link href="/" className="hover:text-[#394B40]">{tNav("home")}</Link> /{" "}
          <Link href="/products" className="hover:text-[#394B40]">{tNav("products")}</Link> /{" "}
          <span className="font-semibold text-[#292B28]">{loc.name}</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="heading-page text-[#292B28]">{loc.name}</h1>
          <p className="mt-4 text-lg text-[#696B64]">{loc.shortDescription}</p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-[#696B64] lg:col-span-8">
            {loc.editorialIntro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="rounded-2xl border border-[#DED8CE] bg-white p-6 lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#AE7862]">
              {tNav("applications")}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#292B28]">
              {loc.selectionGuidance.map((g) => (
                <li key={g}>• {g}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              locale={appLocale}
              categoryName={loc.name}
              labels={{
                viewDetails: tCommon("viewDetails"),
                addToQuote: tCommon("addToQuote"),
                addedToQuote: tCommon("addedToQuote"),
                photoPending: tCommon("photoPending"),
              }}
            />
          ))}
        </div>
      </section>
    </>
  );
}
