import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  ArrowRight,
} from "lucide-react";

const APP_ICONS: Record<string, string> = {
  "facial-care": "/images/icons/face-care.webp",
  "hair-care": "/images/icons/hair-care.webp",
  "body-care": "/images/icons/body-care.webp",
  hammam: "/images/icons/hammam.webp",
  "traditional-colour-cosmetics": "/images/icons/traditional-mortar.webp",
};

const CATEGORY_ICONS: Record<string, string> = {
  "botanical-oils": "/images/icons/oil-bottle.webp",
  "facial-care": "/images/icons/face-care.webp",
  "hair-care": "/images/icons/hair-care.webp",
  "traditional-beauty": "/images/icons/traditional-mortar.webp",
  "hammam-body-care": "/images/icons/hammam.webp",
};

const COLLECTION_ICONS = [
  "/images/icons/hammam.webp",
  "/images/icons/oil-bottle.webp",
  "/images/icons/dropper-botanical.webp",
];
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getFeaturedProducts } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { ARTICLES } from "@/data/articles";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductSelector } from "@/components/products/ProductSelector";
import { HOME_COPY } from "@/data/pages/home-copy";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HeroCategorySlider, type HeroCategorySlide } from "@/components/sections/HeroCategorySlider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const copy = HOME_COPY[appLocale];

  return buildPageMetadata({
    locale: appLocale,
    path: "/",
    title: copy.seoTitle,
    description: copy.seoDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;

  const t = await getTranslations({ locale: appLocale, namespace: "home" });
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });

  const copy = HOME_COPY[appLocale];
  const featuredProducts = getFeaturedProducts().slice(0, 9);
  const featuredArticles = ARTICLES.slice(0, 3);
  const faqJsonLd = buildFaqJsonLd(copy.faqs);

  const HERO_CATEGORY_IMAGES: Record<string, string> = {
    "botanical-oils": "/images/products/moroccan-argan-oil-pure.webp",
    "hammam-body-care": "/images/products/moroccan-black-soap-beldi.webp",
    "traditional-beauty": "/images/products/moroccan-saffron.webp",
    "hair-care": "/images/products/sidr-powder.webp",
  };
  const heroSlides: HeroCategorySlide[] = [
    "botanical-oils",
    "hammam-body-care",
    "traditional-beauty",
    "hair-care",
  ].reduce<HeroCategorySlide[]>((acc, slug) => {
    const cat = CATEGORIES.find((c) => c.slug === slug);
    if (cat) {
      acc.push({
        slug: cat.slug,
        title: cat.locales[appLocale].name,
        subtitle: cat.locales[appLocale].shortDescription,
        image: HERO_CATEGORY_IMAGES[slug],
      });
    }
    return acc;
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 01 — HERO */}
      <section className="organica-footer-bg relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden rounded-b-[28px] pb-16 pt-14 text-[#F7F8EF] shadow-[0_18px_45px_-20px_rgba(16,45,28,0.45)] sm:rounded-b-[40px] sm:pb-20 lg:rounded-b-[48px] lg:pb-24 lg:pt-20">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <h1 className="heading-hero text-white">
              {t("heroTitle")}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E7EED0] sm:text-lg">
              {t("heroSubtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/products"
                className="organica-gold-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold shadow-[0_6px_18px_rgba(197,154,25,0.28)] transition hover:brightness-105"
              >
                <span>{t("heroPrimaryCta")}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/applications"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/15"
              >
                <span>{t("heroSecondaryCta")}</span>
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2.5 text-xs font-semibold text-[#ecd086]">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FAF5EC] p-0.5">
                <Image
                  src="/images/icons/quality-docs.webp"
                  alt=""
                  width={18}
                  height={18}
                  className="h-4 w-4 object-contain"
                />
              </span>
              <span>{t("heroVerified")}</span>
            </p>
          </div>

          <div className="lg:col-span-6">
            <HeroCategorySlider slides={heroSlides} />
          </div>
        </div>
      </section>

      <div className="organica-home-experience">
        {/* 02 — BROWSE BY BEAUTY APPLICATION */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
              {t("appsEyebrow")}
            </p>
            <h2 className="heading-section mt-2 text-[#153B24]">
              {t("appsTitle")}
            </h2>
            <p className="mt-3 text-base text-[#425B47]">{t("appsSubtitle")}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {copy.apps.map((app) => (
              <Link
                key={app.slug}
                href={`/products?application=${app.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] p-5 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] transition-all hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)]"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE4CE] bg-[#FAF5EC] p-2">
                    <Image
                      src={APP_ICONS[app.slug] || "/images/icons/cosmetics-set.webp"}
                      alt={app.title}
                      width={36}
                      height={36}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#153B24] group-hover:text-[#2E6A41]">
                    {app.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#425B47]">
                    {app.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2E6A41]">
                  {tCommon("learnMore")} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 03 — FEATURED PRODUCTS */}
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
                  {t("featuredEyebrow")}
                </p>
                <h2 className="heading-section mt-2 text-[#153B24]">
                  {t("featuredTitle")}
                </h2>
                <p className="mt-3 text-base text-[#425B47]">
                  {t("featuredSubtitle")}
                </p>
              </div>
              <Link
                href="/products"
                className="organica-gold-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm transition hover:brightness-105"
              >
                <span>{t("heroPrimaryCta")} (16)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => {
                const cat = CATEGORIES.find(
                  (c) => c.slug === product.primaryCategory
                );
                return (
                  <ProductCard
                    key={product.slug}
                    product={product}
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
          </div>
        </section>

        {/* 04 — EXPLORE PRODUCT CATEGORIES */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
            {t("categoriesEyebrow")}
          </p>
          <h2 className="heading-section mt-2 text-[#153B24]">
            {t("categoriesTitle")}
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] p-5 shadow-[0_6px_20px_-8px_rgba(21,59,36,0.08)] transition-all hover:border-[#91B66D] hover:shadow-[0_14px_30px_-10px_rgba(21,59,36,0.16)]"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE4CE] bg-[#FAF5EC] p-2">
                    <Image
                      src={CATEGORY_ICONS[cat.slug] || "/images/icons/cosmetics-set.webp"}
                      alt={cat.locales[appLocale].name}
                      width={36}
                      height={36}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#153B24] group-hover:text-[#2E6A41]">
                    {cat.locales[appLocale].name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#425B47]">
                    {cat.locales[appLocale].shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2E6A41]">
                  {tCommon("learnMore")} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* 05 — MOROCCAN BOTANICAL INGREDIENTS */}
      <section className="bg-[#F9F8F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
              {t("botanicalEyebrow")}
            </p>
            <h2 className="heading-section mt-2 text-[#153B24]">
              {t("botanicalTitle")}
            </h2>
            <p className="mt-3 text-base text-[#425B47]">
              {t("botanicalLead")}
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {copy.botanicalItems.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full bg-[#F5F7EC]">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5A745E]">
                    {item.species}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold italic text-[#153B24]">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#425B47]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — PRODUCT SELECTION GUIDANCE and INTERACTIVE SELECTOR */}
      <section id="selector" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
            {t("selectionEyebrow")}
          </p>
          <h2 className="heading-section mt-2 text-[#153B24]">
            {t("selectionTitle")}
          </h2>
          <p className="mt-3 text-base text-[#425B47]">
            {t("selectionSubtitle")}
          </p>
        </div>
        <ProductSelector locale={appLocale} />
      </section>

      {/* BLACK SEED OIL VIDEO SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#DCE4CE] bg-[#102D1C] shadow-md">
              <video
                src="/videos/black-seed-oil.mp4"
                poster="/images/products/black-seed-oil.webp"
                controls
                playsInline
                preload="metadata"
                className="aspect-[9/16] max-h-[460px] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
              {copy.blackSeedVideo.eyebrow}
            </p>
            <h2 className="heading-section mt-2 text-[#153B24]">
              {copy.blackSeedVideo.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#425B47]">
              {copy.blackSeedVideo.description}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#153B24]">
              {copy.blackSeedVideo.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Image
                    src="/images/icons/verified-badge.webp"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-0.5 h-4 w-4 shrink-0 object-contain"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products/black-seed-oil"
                className="organica-gold-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-sm transition hover:brightness-105"
              >
                <span>{copy.blackSeedVideo.ctaProduct}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href="/request-quote"
                className="inline-flex items-center rounded-xl border border-[#DCE4CE] bg-[#F9F8F5] px-6 py-3 text-sm font-semibold text-[#153B24] hover:border-[#91B66D]"
              >
                {tCommon("requestQuote")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 07 and 08 — QUALITY and PRODUCT IDENTITY (DARK FOREST SURFACE) */}
      <section className="organica-footer-bg py-16 text-[#F7F8EF]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ecd086]">
              {t("qualityEyebrow")}
            </p>
            <h2 className="heading-section mt-2 text-white">
              {t("qualityTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E7EED0]">
              {t("qualityText")}
            </p>
            <ul className="mt-6 space-y-3">
              {copy.qualityPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-[#F7F8EF]">
                  <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain invert" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quality"
                className="organica-gold-btn rounded-xl px-6 py-3 text-sm font-bold transition hover:brightness-105"
              >
                {tCommon("learnMore")} — {t("qualityTitle")}
              </Link>
              <Link
                href="/benefits"
                className="rounded-xl border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                {tCommon("learnMore")} — Benefits Hub
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-3xl border border-white/15">
              <Image
                src="/images/products/moroccan-argan-oil-pure.webp"
                alt="Moroccan Argan Oil batch-verified export bottle"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 09 and 10 — WHOLESALE and PRIVATE LABEL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-8 shadow-sm">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
                <Image
                  src="/images/icons/wholesale-export.webp"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
                <span>{t("wholesaleEyebrow")}</span>
              </div>
              <h2 className="heading-section mt-2 text-[#153B24]">
                {t("wholesaleTitle")}
              </h2>
              <p className="mt-3 text-base text-[#425B47]">
                {t("wholesaleText")}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#153B24]">
                {copy.wholesalePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 rounded-xl bg-[#153B24] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E6A41]"
              >
                <span>{tCommon("learnMore")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-8 shadow-sm">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
                <Image
                  src="/images/icons/private-label.webp"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
                <span>{t("privateLabelEyebrow")}</span>
              </div>
              <h2 className="heading-section mt-2 text-[#153B24]">
                {t("privateLabelTitle")}
              </h2>
              <p className="mt-3 text-base text-[#425B47]">
                {t("privateLabelText")}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#153B24]">
                {copy.privateLabelPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Image src="/images/icons/verified-badge.webp" alt="" width={16} height={16} className="mt-0.5 h-4 w-4 shrink-0 object-contain" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8">
              <Link
                href="/private-label"
                className="organica-gold-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold hover:brightness-105"
              >
                <span>{tCommon("learnMore")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11 — MOROCCAN BEAUTY COLLECTIONS */}
      <section className="bg-[#F9F8F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
            {t("collectionsEyebrow")}
          </p>
          <h2 className="heading-section mt-2 text-[#153B24]">
            {t("collectionsTitle")}
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {copy.collections.map((col, idx) => (
              <div
                key={col.title}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] p-6 shadow-sm"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE4CE] bg-[#FAF5EC] p-2">
                    <Image
                      src={COLLECTION_ICONS[idx] || "/images/icons/cosmetics-set.webp"}
                      alt={col.title}
                      width={34}
                      height={34}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#153B24]">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#425B47]">{col.subtitle}</p>
                  <ul className="mt-5 space-y-2 border-t border-[#E6ECE0] pt-4 text-sm text-[#153B24]">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E6A41]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    href={col.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E6A41] hover:underline"
                  >
                    <span>{tCommon("learnMore")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — MOROCCAN ORIGIN AND HERITAGE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7]">
              <Image
                src="/images/brand/logistics.webp"
                alt="Marrakech export logistics and Moroccan Organica supply desk"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
              {t("heritageEyebrow")}
            </p>
            <h2 className="heading-section mt-2 text-[#153B24]">
              {t("heritageTitle")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#425B47]">
              {t("heritageText")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#153B24] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2E6A41]"
              >
                <span>{tCommon("learnMore")}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4CE] bg-[#FFFEF7] px-6 py-3 text-sm font-semibold text-[#153B24] hover:border-[#91B66D]"
              >
                <span>{t("finalCtaButton")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 13 — BEAUTY JOURNAL */}
      <section className="bg-[#F9F8F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
                {t("journalEyebrow")}
              </p>
              <h2 className="heading-section mt-2 text-[#153B24]">
                {t("journalTitle")}
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[#2E6A41] hover:underline"
            >
              {tCommon("learnMore")} →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((art) => {
              const loc = art.locales[appLocale];
              return (
                <article
                  key={art.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] shadow-sm"
                >
                  <Link
                    href={`/blog/${art.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7EC]"
                  >
                    <Image
                      src={art.image}
                      alt={loc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold text-[#A87F12]">
                      {loc.categoryLabel} • {art.readTimeMinutes} {tCommon("minRead")}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#153B24]">
                      <Link href={`/blog/${art.slug}`} className="hover:text-[#2E6A41]">
                        {loc.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-[#425B47]">
                      {loc.excerpt}
                    </p>
                    <Link
                      href={`/blog/${art.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2E6A41] hover:underline"
                    >
                      {tCommon("readArticle")} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14 — FREQUENTLY ASKED QUESTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87F12]">
            {t("faqEyebrow")}
          </p>
          <h2 className="heading-section mt-2 text-[#153B24]">
            {t("faqTitle")}
          </h2>
        </div>

        <div className="mt-10">
          <FaqAccordion items={copy.faqs} />
        </div>
      </section>

      {/* 15 — FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="organica-footer-bg rounded-3xl px-6 py-12 text-center text-[#F7F8EF] sm:px-12">
          <h2 className="heading-section text-white">{t("finalCtaTitle")}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#E7EED0]">
            {t("finalCtaText")}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/request-quote"
              className="organica-gold-btn inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold transition hover:brightness-105"
            >
              <span>{t("finalCtaButton")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              {tCommon("requestSample")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
