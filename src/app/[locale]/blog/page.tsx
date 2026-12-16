import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { ARTICLES } from "@/data/articles";
import { buildPageMetadata } from "@/lib/seo";

const BLOG_COPY: Record<AppLocale, { title: string; desc: string; h1: string; intro: string }> = {
  en: {
    title: "Beauty Journal and Technical Guides | Beauty Products Morocco",
    desc: "Original B2B guides on Moroccan Argan Oil, Prickly Pear Seed Oil, Blue Nila formats, Hammam collections, Saffron, Olive Oil, Lip Balm, Frankincense, and Black Seed Oil.",
    h1: "Moroccan Beauty Journal",
    intro: "Original sourcing, formulation, packaging, and compliance guides for international beauty buyers.",
  },
  fr: {
    title: "Journal Beauté et Guides Techniques | Beauty Products Morocco",
    desc: "Guides B2B sur l'huile d'argan, la figue de Barbarie, le Nila bleu, le hammam, le safran, l'olive, le baume à lèvres, l'encens et la nigelle.",
    h1: "Journal Beauté Marocaine",
    intro: "Guides originaux d'approvisionnement, formulation, packaging et conformité pour acheteurs B2B.",
  },
  ar: {
    title: "مجلة الجمال والأدلة الفنية | Beauty Products Morocco",
    desc: "أدلة مهنية حول زيت الأركان والتين الشوكي والنيلة والحمام والزعفران وزيت الزيتون ومرطب الشفاه واللبان وحبة البركة.",
    h1: "مجلة الجمال المغربي",
    intro: "أدلة متخصصة في التوريد والتركيبات والتغليف ووثائق الجودة للمشترين الدوليين.",
  },
  es: {
    title: "Diario de Belleza y Guías Técnicas | Beauty Products Morocco",
    desc: "Guías B2B sobre Argán, Higo Chumbo, Nila Azul, Hammam, Azafrán, Oliva, Bálsamo Labial, Incienso y Comino Negro.",
    h1: "Diario de Belleza Marroquí",
    intro: "Guías originales de abastecimiento, formulación, envases y cumplimiento para compradores B2B.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const c = BLOG_COPY[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/blog", title: c.title, description: c.desc });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const c = BLOG_COPY[appLocale];
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <h1 className="heading-page text-[#292B28]">{c.h1}</h1>
        <p className="mt-4 text-base text-[#696B64]">{c.intro}</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((art) => {
          const loc = art.locales[appLocale];
          return (
            <article
              key={art.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DED8CE] bg-white"
            >
              <Link href={`/blog/${art.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE5DA]">
                <Image
                  src={art.image}
                  alt={loc.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold text-[#AE7862]">
                  {loc.categoryLabel} • {art.readTimeMinutes} {tCommon("minRead")}
                </span>
                <h2 className="mt-2 text-lg font-semibold leading-snug text-[#292B28]">
                  <Link href={`/blog/${art.slug}`} className="hover:text-[#394B40]">
                    {loc.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#696B64]">{loc.excerpt}</p>
                <Link
                  href={`/blog/${art.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#394B40] hover:underline"
                >
                  {tCommon("readArticle")} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
