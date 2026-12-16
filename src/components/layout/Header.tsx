"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  X,
  Globe,
} from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { LOCALE_LABELS, routing, type AppLocale } from "@/i18n/routing";
import { CATEGORIES } from "@/data/categories";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  const handleLocaleSwitch = (targetLocale: AppLocale) => {
    setLangMenuOpen(false);
    setMobileOpen(false);
    router.replace(pathname, { locale: targetLocale });
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="organica-footer-bg sticky top-0 z-50 border-b border-[#D4A032]/30 text-white shadow-[0_8px_28px_-12px_rgba(16,45,28,0.65)]">
      <div className="flex w-full items-stretch">
        {/* Left outer cream filler for viewports wider than max-w-7xl */}
        <div className="flex-1 bg-[#FAF5EC]" />

        <div className="relative mx-auto flex w-full max-w-7xl items-stretch justify-between">
          {/* Logo Area on Cream */}
          <div className="relative z-10 flex shrink-0 items-center bg-[#FAF5EC] py-2.5 pe-4 ps-4 sm:pe-6 sm:ps-6 lg:pe-8 lg:ps-8">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/brand/logo-horizontal.webp"
                alt="Beauty Products Morocco"
                width={175}
                height={48}
                priority
                className="h-9 w-auto object-contain sm:h-10"
              />
            </Link>

            {/* Curved Gold-Edged Divider SVG */}
            <svg
              viewBox="0 0 80 72"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -end-11 top-0 h-full w-12 rtl:-scale-x-100"
            >
              <path
                d="M0,0 L28,0 C48,0 42,72 76,72 L0,72 Z"
                fill="#FAF5EC"
              />
              <path
                d="M28,0 C48,0 42,72 76,72"
                fill="none"
                stroke="#D4A032"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* Right/End Dark Forest Navigation & Actions */}
          <div className="relative z-10 flex flex-1 items-center justify-end gap-4 py-2.5 pe-4 ps-12 sm:pe-6 lg:justify-between lg:pe-8 lg:ps-16">
            {/* Desktop Navigation (Home removed — logo links to /) */}
            <nav className="hidden items-center gap-5 text-[14px] font-medium lg:flex">

            {/* Products Mega Dropdown (direct link on click, categories on hover) */}
            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                href="/products"
                onClick={() => setProductsMenuOpen(false)}
                className={`inline-flex items-center gap-1 py-2 transition-colors hover:text-[#ecd086] ${
                  isActive("/products") || isActive("/categories")
                    ? "font-semibold text-[#ecd086]"
                    : "text-white/95"
                }`}
              >
                <span>{t("products")}</span>
                <ChevronDown className="h-4 w-4" />
              </Link>

              {productsMenuOpen && (
                <div className="absolute start-0 top-full w-[420px] rounded-2xl border border-[#DCE4CE] bg-[#FFFEF7] p-5 text-[#153B24] shadow-2xl">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5A745E]">
                    {t("categoriesTitle")}
                  </p>
                  <div className="grid gap-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/categories/${cat.slug}`}
                        onClick={() => setProductsMenuOpen(false)}
                        className="rounded-xl p-2.5 transition-colors hover:bg-[#F5F7EC]"
                      >
                        <p className="text-sm font-semibold text-[#153B24]">
                          {cat.locales[locale].name}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#425B47]">
                          {cat.locales[locale].shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-end border-t border-[#E6ECE0] pt-3">
                    <Link
                      href="/applications"
                      onClick={() => setProductsMenuOpen(false)}
                      className="text-xs font-medium text-[#A87F12] hover:underline"
                    >
                      {t("applications")}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/wholesale"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/wholesale") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("wholesale")}
            </Link>
            <Link
              href="/private-label"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/private-label") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("privateLabel")}
            </Link>
            <Link
              href="/about"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/about") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("about")}
            </Link>
            <Link
              href="/benefits"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/benefits") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("benefits")}
            </Link>
            <Link
              href="/blog"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/blog") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("blog")}
            </Link>
            <Link
              href="/contact"
              className={`transition-colors hover:text-[#ecd086] ${
                isActive("/contact") ? "font-semibold text-[#ecd086]" : "text-white/95"
              }`}
            >
              {t("contact")}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#ecd086] hover:text-[#ecd086]"
            >
              <Search className="h-4 w-4" />
            </button>

            <span className="hidden h-5 w-px bg-white/20 sm:inline-block" />

            {/* Language Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-expanded={langMenuOpen}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-semibold uppercase text-white transition-colors hover:border-[#ecd086]"
              >
                <Globe className="h-3.5 w-3.5 text-[#ecd086]" />
                <span>{locale.toUpperCase()}</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              {langMenuOpen && (
                <div className="absolute end-0 top-full mt-2 w-40 rounded-xl border border-[#DCE4CE] bg-[#FFFEF7] p-1.5 text-[#153B24] shadow-xl">
                  {routing.locales.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => handleLocaleSwitch(loc)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-xs font-medium transition-colors ${
                        loc === locale
                          ? "bg-[#153B24] text-white"
                          : "text-[#153B24] hover:bg-[#F5F7EC]"
                      }`}
                    >
                      <span>{LOCALE_LABELS[loc].nativeName}</span>
                      <span className="uppercase opacity-70">{loc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Gold Quote CTA Pill */}
            <Link
              href="/request-quote"
              className="organica-gold-btn relative hidden items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold shadow-[0_2px_12px_rgba(212,168,79,0.35)] transition hover:brightness-105 sm:inline-flex"
            >
              <span>{t("requestQuote")}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        </div>

        {/* Right outer dark filler for viewports wider than max-w-7xl */}
        <div className="flex-1" />
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/15 bg-[#102D1C] px-4 py-3">
          <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl gap-2">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="flex-1 rounded-full border border-[#DCE4CE] bg-[#FFFEF7] px-4 py-2 text-sm text-[#153B24] focus:outline-none"
            />
            <button
              type="submit"
              className="organica-gold-btn rounded-full px-5 py-2 text-sm font-semibold"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#102D1C] p-5 text-white lg:hidden">
          <div className="flex flex-col gap-3 text-base font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)} className="py-1">
              {t("home")}
            </Link>
            <Link href="/products" onClick={() => setMobileOpen(false)} className="py-1">
              {t("products")}
            </Link>
            <Link href="/applications" onClick={() => setMobileOpen(false)} className="py-1 ps-4 text-sm text-[#ecd086]">
              {t("applications")}
            </Link>
            <Link href="/benefits" onClick={() => setMobileOpen(false)} className="py-1">
              {t("benefits")}
            </Link>
            <Link href="/wholesale" onClick={() => setMobileOpen(false)} className="py-1">
              {t("wholesale")}
            </Link>
            <Link href="/private-label" onClick={() => setMobileOpen(false)} className="py-1">
              {t("privateLabel")}
            </Link>
            <Link href="/quality" onClick={() => setMobileOpen(false)} className="py-1">
              {t("quality")}
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="py-1">
              {t("blog")}
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="py-1">
              {t("about")}
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-1">
              {t("contact")}
            </Link>
            <Link
              href="/request-quote"
              onClick={() => setMobileOpen(false)}
              className="organica-gold-btn mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold"
            >
              <span>{t("requestQuote")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
