import Image from "next/image";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/lib/site-config";

export async function Footer({ locale }: { locale: AppLocale }) {
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tFooter = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="organica-footer-bg mt-12 rounded-t-[28px] text-[#F7F8EF] sm:rounded-t-[40px] lg:rounded-t-[48px]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block rounded-xl bg-[#FFFEF7] px-3 py-2">
              <Image
                src="/images/brand/logo-horizontal.webp"
                alt="Beauty Products Morocco"
                width={175}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#E7EED0]">
              {tFooter("description")}
            </p>
            <p className="mt-3 text-xs font-medium text-[#ecd086]">
              {tFooter("ownershipNote")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#ecd086]">
              {tFooter("quickLinks")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7EED0]">
              <li><Link href="/products" className="hover:text-white">{tNav("products")}</Link></li>
              <li><Link href="/applications" className="hover:text-white">{tNav("applications")}</Link></li>
              <li><Link href="/benefits" className="hover:text-white">{tNav("benefits")}</Link></li>
              <li><Link href="/wholesale" className="hover:text-white">{tNav("wholesale")}</Link></li>
              <li><Link href="/private-label" className="hover:text-white">{tNav("privateLabel")}</Link></li>
              <li><Link href="/quality" className="hover:text-white">{tNav("quality")}</Link></li>
              <li><Link href="/blog" className="hover:text-white">{tNav("blog")}</Link></li>
              <li><Link href="/about" className="hover:text-white">{tNav("about")}</Link></li>
            </ul>
          </div>

          {/* Categories and Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#ecd086]">
              {tFooter("categories")}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7EED0]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/categories/${cat.slug}`} className="hover:text-white">
                    {cat.locales[locale].name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-[#ecd086]">
              {tFooter("legal")}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#E7EED0]">
              <li><Link href="/faq" className="hover:text-white">{tNav("faq")}</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">{tFooter("privacy")}</Link></li>
              <li><Link href="/terms" className="hover:text-white">{tFooter("terms")}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#ecd086]">
              {tFooter("contactTitle")}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#E7EED0]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                <a href={`tel:${SITE_CONFIG.contact.phoneHref}`} className="hover:text-white" dir="ltr">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ecd086]" />
                <span>
                  {SITE_CONFIG.contact.address}
                  <br />
                  <span className="text-xs text-[#E7EED0]/80">{SITE_CONFIG.contact.factoryNote}</span>
                </span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#2E6A41] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#118D14]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/request-quote"
                className="organica-gold-btn inline-flex items-center rounded-full px-4 py-2 text-xs font-bold transition hover:brightness-105"
              >
                {tNav("requestQuote")}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#E7EED0]/80 sm:flex-row sm:items-center">
          <p>{tFooter("rights")}</p>
          <div className="flex gap-4">
            <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Instagram
            </a>
            <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Facebook
            </a>
            <a href={SITE_CONFIG.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
