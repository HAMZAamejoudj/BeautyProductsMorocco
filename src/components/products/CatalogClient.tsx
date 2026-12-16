"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import type {
  ApplicationSlug,
  CategorySlug,
  ProductRecord,
} from "@/data/products/types";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "./ProductCard";

interface CatalogClientProps {
  products: ProductRecord[];
  locale: AppLocale;
  initialQuery?: string;
  initialCategory?: string;
  initialApplication?: string;
  labels: {
    searchPlaceholder: string;
    allCategories: string;
    allApplications: string;
    sortLabel: string;
    sortFeatured: string;
    sortAlpha: string;
    showingCount: string;
    clearFilters: string;
    noResults: string;
    viewDetails: string;
    addToQuote: string;
    addedToQuote: string;
    photoPending: string;
    applications: Record<ApplicationSlug, string>;
  };
}

export function CatalogClient({
  products,
  locale,
  initialQuery = "",
  initialCategory = "all",
  initialApplication = "all",
  labels,
}: CatalogClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string>(initialCategory);
  const [application, setApplication] = useState<string>(initialApplication);
  const [sortBy, setSortBy] = useState<"featured" | "alpha">("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const loc = p.locales[locale];
      const matchesQ =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        p.botanicalOrMaterialName.toLowerCase().includes(q) ||
        loc.shortDescription.toLowerCase().includes(q) ||
        p.skuPrefix.toLowerCase().includes(q);
      const matchesCat =
        category === "all" || p.categories.includes(category as CategorySlug);
      const matchesApp =
        application === "all" ||
        p.applications.includes(application as ApplicationSlug);
      return matchesQ && matchesCat && matchesApp;
    });

    if (sortBy === "alpha") {
      return [...list].sort((a, b) =>
        a.locales[locale].name.localeCompare(b.locales[locale].name, locale)
      );
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [products, locale, query, category, application, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" || category !== "all" || application !== "all";

  return (
    <div>
      {/* Filter and Search Bar */}
      <div className="rounded-2xl border border-[#DED8CE] bg-white p-4 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#696B64]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              className="w-full rounded-full border border-[#DED8CE] bg-[#FAF6F0] py-2.5 pe-4 ps-10 text-sm text-[#292B28] focus:border-[#394B40] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label={labels.allCategories}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-full border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#292B28] focus:border-[#394B40] focus:outline-none"
            >
              <option value="all">{labels.allCategories}</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.locales[locale].name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label={labels.allApplications}
              value={application}
              onChange={(e) => setApplication(e.target.value)}
              className="w-full rounded-full border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#292B28] focus:border-[#394B40] focus:outline-none"
            >
              <option value="all">{labels.allApplications}</option>
              {(Object.keys(labels.applications) as ApplicationSlug[]).map(
                (appKey) => (
                  <option key={appKey} value={appKey}>
                    {labels.applications[appKey]}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label={labels.sortLabel}
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value === "alpha" ? "alpha" : "featured")
              }
              className="w-full rounded-full border border-[#DED8CE] bg-[#FAF6F0] px-4 py-2.5 text-sm text-[#292B28] focus:border-[#394B40] focus:outline-none"
            >
              <option value="featured">{labels.sortFeatured}</option>
              <option value="alpha">{labels.sortAlpha}</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DED8CE]/70 pt-3 text-xs text-[#696B64]">
          <p className="flex items-center gap-1.5 font-medium">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#394B40]" />
            <span>
              {labels.showingCount}: <strong className="text-[#292B28]">{filtered.length}</strong> / {products.length}
            </span>
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setApplication("all");
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#AE7862] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              <span>{labels.clearFilters}</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#DED8CE] bg-white p-12 text-center">
          <p className="text-base text-[#696B64]">{labels.noResults}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => {
            const cat = CATEGORIES.find(
              (c) => c.slug === product.primaryCategory
            );
            return (
              <ProductCard
                key={product.slug}
                product={product}
                locale={locale}
                categoryName={cat?.locales[locale].name || ""}
                labels={{
                  viewDetails: labels.viewDetails,
                  addToQuote: labels.addToQuote,
                  addedToQuote: labels.addedToQuote,
                  photoPending: labels.photoPending,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
