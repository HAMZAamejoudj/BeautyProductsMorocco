"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import type { ApplicationSlug } from "@/data/products/types";
import { ALL_PRODUCTS } from "@/data/products";

import { SELECTOR_LABELS, matchesFormatGroup } from "./selector-config";

export function ProductSelector({ locale }: { locale: AppLocale }) {
  const labels = SELECTOR_LABELS[locale];

  const [selectedApp, setSelectedApp] = useState<ApplicationSlug | "all">("all");
  const [selectedFormat, setSelectedFormat] = useState<
    "all" | "oil" | "powder" | "soap_clay" | "accessory_balm"
  >("all");
  const [purchasingMode, setPurchasingMode] = useState<"wholesale" | "private-label">(
    "wholesale"
  );

  const filtered = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      const appOk = selectedApp === "all" || p.applications.includes(selectedApp);
      const fmtOk = matchesFormatGroup(p.formatType, selectedFormat);
      return appOk && fmtOk;
    });
  }, [selectedApp, selectedFormat]);

  return (
    <div className="rounded-3xl border border-[#DED8CE] bg-white p-6 shadow-sm sm:p-8">
      {/* Controls */}
      <div className="grid gap-6 border-b border-[#DED8CE] pb-6 lg:grid-cols-3">
        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#696B64]">
            {labels.appLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedApp("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedApp === "all"
                  ? "bg-[#394B40] text-white"
                  : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
              }`}
            >
              {labels.allApps}
            </button>
            {(Object.keys(labels.apps) as ApplicationSlug[]).map((appKey) => (
              <button
                key={appKey}
                type="button"
                onClick={() => setSelectedApp(appKey)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedApp === appKey
                    ? "bg-[#394B40] text-white"
                    : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
                }`}
              >
                {labels.apps[appKey]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#696B64]">
            {labels.formatLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedFormat("all")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedFormat === "all"
                  ? "bg-[#394B40] text-white"
                  : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
              }`}
            >
              {labels.allFormats}
            </button>
            {(
              Object.keys(labels.formats) as Array<
                "oil" | "powder" | "soap_clay" | "accessory_balm"
              >
            ).map((fmtKey) => (
              <button
                key={fmtKey}
                type="button"
                onClick={() => setSelectedFormat(fmtKey)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedFormat === fmtKey
                    ? "bg-[#394B40] text-white"
                    : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
                }`}
              >
                {labels.formats[fmtKey]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#696B64]">
            {labels.modeLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPurchasingMode("wholesale")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                purchasingMode === "wholesale"
                  ? "bg-[#AE7862] text-white"
                  : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
              }`}
            >
              {labels.wholesaleMode}
            </button>
            <button
              type="button"
              onClick={() => setPurchasingMode("private-label")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                purchasingMode === "private-label"
                  ? "bg-[#AE7862] text-white"
                  : "bg-[#F5EEE6] text-[#292B28] hover:bg-[#DED8CE]/60"
              }`}
            >
              {labels.privateLabelMode}
            </button>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#292B28]">
          {filtered.length} {labels.resultsCount}
        </p>
        <Link
          href="/request-quote"
          className="inline-flex items-center gap-2 rounded-full bg-[#394B40] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1C4F3B]"
        >
          <span>{labels.transferCta}</span>
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      </div>

      {/* Matching Products Grid */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 6).map((product) => {
          const content = product.locales[locale];

          return (
            <div
              key={product.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-[#292B28]">{content.name}</h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#696B64]">
                  <span className="font-semibold text-[#394B40]">
                    {labels.whyMatch}{" "}
                  </span>
                  {content.cosmeticApplications[0]?.description ||
                    content.shortDescription}
                </p>
              </div>

              <div className="mt-4 border-t border-[#DED8CE]/70 pt-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#E6B84C] to-[#D4A032] px-4 py-2 text-xs font-semibold text-[#153B24] transition hover:brightness-105"
                >
                  <span>{labels.viewProduct}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
