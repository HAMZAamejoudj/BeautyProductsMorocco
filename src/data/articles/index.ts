import { CORE_ARTICLE_SEEDS } from "./core-guides";
import { SPECIALTY_ARTICLE_SEEDS } from "./specialty-guides";
import type { ArticleRecord, ArticleSeed } from "./types";

export type { ArticleRecord, ArticleSection, ArticleLocaleContent } from "./types";

const ALL_SEEDS: ArticleSeed[] = [
  ...CORE_ARTICLE_SEEDS,
  ...SPECIALTY_ARTICLE_SEEDS,
];

export const ARTICLES: ArticleRecord[] = ALL_SEEDS.map((seed) => ({
  slug: seed.slug,
  image: seed.image,
  publishedAt: seed.publishedAt,
  readTimeMinutes: seed.readTimeMinutes,
  relatedProductSlugs: seed.relatedProductSlugs,
  locales: {
    en: {
      title: seed.enTitle,
      seoTitle: `${seed.enTitle} | Beauty Products Morocco Journal`,
      seoDescription: seed.enExcerpt,
      excerpt: seed.enExcerpt,
      categoryLabel: seed.enCategory,
      sections: seed.enBody.map(([heading, paragraphs]) => ({ heading, paragraphs })),
      keyTakeaways: seed.enTakeaways,
    },
    fr: {
      title: seed.frTitle,
      seoTitle: `${seed.frTitle} | Journal Beauty Products Morocco`,
      seoDescription: seed.frExcerpt,
      excerpt: seed.frExcerpt,
      categoryLabel: seed.frCategory,
      sections: seed.frBody.map(([heading, paragraphs]) => ({ heading, paragraphs })),
      keyTakeaways: seed.frTakeaways,
    },
    ar: {
      title: seed.arTitle,
      seoTitle: `${seed.arTitle} | مجلة Beauty Products Morocco`,
      seoDescription: seed.arExcerpt,
      excerpt: seed.arExcerpt,
      categoryLabel: seed.arCategory,
      sections: seed.arBody.map(([heading, paragraphs]) => ({ heading, paragraphs })),
      keyTakeaways: seed.arTakeaways,
    },
    es: {
      title: seed.esTitle,
      seoTitle: `${seed.esTitle} | Diario Beauty Products Morocco`,
      seoDescription: seed.esExcerpt,
      excerpt: seed.esExcerpt,
      categoryLabel: seed.esCategory,
      sections: seed.esBody.map(([heading, paragraphs]) => ({ heading, paragraphs })),
      keyTakeaways: seed.esTakeaways,
    },
  },
}));

const ALIAS_MAP: Record<string, string> = {
  "cyperus-rotundus-oil-guide": "black-seed-oil-composition-extraction-beauty",
  "evaluating-moroccan-tabrima-powder": "hammam-products-black-soap-ghassoul-kessa",
  "moroccan-rose-water-hydrosol-vs-formulated": "product-documentation-guide",
  "how-to-build-private-label-collection": "private-label-argan-oil-lip-balm",
};

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  const resolved = ALIAS_MAP[slug] || slug;
  return ARTICLES.find((a) => a.slug === resolved);
}

export function getArticlesForProduct(slugs: string[]): ArticleRecord[] {
  const seen = new Set<string>();
  const result: ArticleRecord[] = [];
  for (const s of slugs) {
    const art = getArticleBySlug(s);
    if (art && !seen.has(art.slug)) {
      seen.add(art.slug);
      result.push(art);
    }
  }
  return result;
}
