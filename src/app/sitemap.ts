import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { ALL_PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { ARTICLES } from "@/data/articles";
import { buildLocalizedUrl } from "@/lib/site-config";

const STATIC_PATHS = [
  "/",
  "/products",
  "/applications",
  "/benefits",
  "/wholesale",
  "/private-label",
  "/quality",
  "/about",
  "/blog",
  "/faq",
  "/contact",
  "/request-quote",
  "/privacy-policy",
  "/terms",
];

function buildAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = buildLocalizedUrl(loc, path);
  }
  languages["x-default"] = buildLocalizedUrl(routing.defaultLocale, path);
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");
  const entries: MetadataRoute.Sitemap = [];

  const allPaths = [
    ...STATIC_PATHS,
    ...CATEGORIES.map((c) => `/categories/${c.slug}`),
    ...ALL_PRODUCTS.map((p) => `/products/${p.slug}`),
    ...ARTICLES.map((a) => `/blog/${a.slug}`),
  ];

  for (const path of allPaths) {
    for (const locale of routing.locales) {
      entries.push({
        url: buildLocalizedUrl(locale, path),
        lastModified,
        changeFrequency: path === "/" || path === "/products" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : path.startsWith("/products/") ? 0.9 : 0.8,
        alternates: buildAlternates(path),
      });
    }
  }

  return entries;
}
