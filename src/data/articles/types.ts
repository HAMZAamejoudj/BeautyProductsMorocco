import type { AppLocale } from "@/i18n/routing";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleLocaleContent {
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  categoryLabel: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
}

export interface ArticleRecord {
  slug: string;
  image: string;
  publishedAt: string;
  readTimeMinutes: number;
  relatedProductSlugs: string[];
  locales: Record<AppLocale, ArticleLocaleContent>;
}

export interface ArticleSeed {
  slug: string;
  image: string;
  publishedAt: string;
  readTimeMinutes: number;
  relatedProductSlugs: string[];
  enTitle: string;
  frTitle: string;
  arTitle: string;
  esTitle: string;
  enCategory: string;
  frCategory: string;
  arCategory: string;
  esCategory: string;
  enExcerpt: string;
  frExcerpt: string;
  arExcerpt: string;
  esExcerpt: string;
  enBody: [string, string[]][];
  frBody: [string, string[]][];
  arBody: [string, string[]][];
  esBody: [string, string[]][];
  enTakeaways: string[];
  frTakeaways: string[];
  arTakeaways: string[];
  esTakeaways: string[];
}
