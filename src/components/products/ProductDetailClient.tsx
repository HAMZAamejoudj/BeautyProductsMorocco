"use client";

import React, { useState } from "react";
import { Maximize2, X, ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { ProductFormatOption, ProductRecord } from "@/data/products/types";
import type { AppLocale } from "@/i18n/routing";
import { ProductImage } from "./ProductImage";

interface ProductDetailClientProps {
  product: ProductRecord;
  locale: AppLocale;
  categoryName: string;
  labels: {
    addToQuote: string;
    addedToQuote: string;
    requestQuote: string;
    requestSample: string;
    photoPending: string;
    selectPackaging: string;
    selectFormat: string;
    presentation: string;
    appearance: string;
    handling: string;
    intendedUse: string;
    packaging: string;
    documentation: string;
  };
}

export function ProductDetailHeroClient({
  product,
  locale,
  categoryName,
  labels,
}: ProductDetailClientProps) {
  const content = product.locales[locale];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedPackaging, setSelectedPackaging] = useState(
    product.packagingOptions[0] || "Standard"
  );
  const [selectedFormatIdx, setSelectedFormatIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const hasFormats = Boolean(content.formatOptions && content.formatOptions.length > 0);
  const activeFormat: ProductFormatOption | undefined = hasFormats
    ? content.formatOptions![selectedFormatIdx]
    : undefined;

  const displayImage =
    activeFormat?.image || product.images[activeImageIdx] || product.images[0] || null;

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-6">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DED8CE] bg-white">
            <ProductImage
              src={displayImage}
              alt={content.imageAlt}
              botanicalName={product.botanicalOrMaterialName}
              hasAuthenticPhoto={product.hasAuthenticPhoto}
              pendingLabel={labels.photoPending}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-full w-full"
            />
            {product.hasAuthenticPhoto && displayImage && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge product image"
                className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#292B28] shadow-md transition hover:bg-white"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
          </div>

          {product.hasAuthenticPhoto && product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative h-20 w-24 overflow-hidden rounded-xl border-2 transition-all ${
                    activeImageIdx === idx
                      ? "border-[#394B40]"
                      : "border-[#DED8CE] opacity-75 hover:opacity-100"
                  }`}
                >
                  <ProductImage
                    src={img}
                    alt={`${content.name} view ${idx + 1}`}
                    botanicalName={product.botanicalOrMaterialName}
                    hasAuthenticPhoto={true}
                    pendingLabel={labels.photoPending}
                    sizes="96px"
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Identity, Format and Actions */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#394B40]/10 px-3 py-1 text-xs font-semibold text-[#394B40]">
                {categoryName}
              </span>
              <span className="text-xs font-medium text-[#696B64]">
                SKU: {product.skuPrefix}
              </span>
            </div>

            <h1 className="heading-page mt-3 text-[#292B28]">{content.h1}</h1>
            <p className="mt-1.5 text-sm italic text-[#696B64]">
              {product.botanicalOrMaterialName}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#292B28]">
              {content.shortDescription}
            </p>

            {/* Format Selector (e.g., Blue Nila Powder vs Stone) */}
            {hasFormats && content.formatOptions && (
              <div className="mt-6 rounded-2xl border border-[#DED8CE] bg-[#FAF6F0] p-4">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#696B64]">
                  {labels.selectFormat}
                </p>
                <div className="flex flex-wrap gap-2">
                  {content.formatOptions.map((fmt, idx) => (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setSelectedFormatIdx(idx)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        selectedFormatIdx === idx
                          ? "bg-[#394B40] text-white"
                          : "border border-[#DED8CE] bg-white text-[#292B28] hover:border-[#394B40]"
                      }`}
                    >
                      {fmt.name}
                    </button>
                  ))}
                </div>
                {activeFormat && (
                  <dl className="mt-4 grid gap-2 text-xs text-[#292B28] sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-[#696B64]">{labels.presentation}</dt>
                      <dd className="mt-0.5">{activeFormat.presentation}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#696B64]">{labels.handling}</dt>
                      <dd className="mt-0.5">{activeFormat.handling}</dd>
                    </div>
                  </dl>
                )}
              </div>
            )}

            {/* Packaging Selection */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#696B64]">
                {labels.selectPackaging}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.packagingOptions.map((pkg) => (
                  <button
                    key={pkg}
                    type="button"
                    onClick={() => setSelectedPackaging(pkg)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                      selectedPackaging === pkg
                        ? "border-[#394B40] bg-[#394B40]/10 font-semibold text-[#394B40]"
                        : "border-[#DED8CE] bg-white text-[#292B28] hover:border-[#394B40]"
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#DED8CE] pt-6">
            <Link
              href="/request-quote"
              className="organica-gold-btn inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold shadow-sm transition hover:brightness-105"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{labels.requestQuote}</span>
            </Link>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Sample Request: ${content.name}`)}`}
              className="inline-flex items-center justify-center rounded-full border border-[#DCE4CE] bg-[#FFFEF7] px-5 py-3.5 text-sm font-semibold text-[#153B24] hover:border-[#91B66D]"
            >
              {labels.requestSample}
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && displayImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close enlarged view"
            className="absolute end-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#292B28]"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative h-[75vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <ProductImage
              src={displayImage}
              alt={content.imageAlt}
              botanicalName={product.botanicalOrMaterialName}
              hasAuthenticPhoto={true}
              pendingLabel={labels.photoPending}
              sizes="100vw"
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
