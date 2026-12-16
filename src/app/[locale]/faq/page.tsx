import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { FAQ_DATA } from "@/data/pages/editorial-pages-2";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const d = FAQ_DATA[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/faq", title: d.seoTitle, description: d.seoDescription });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const d = FAQ_DATA[appLocale];
  const faqJsonLd = buildFaqJsonLd(d.items.map((x) => ({ question: x.q, answer: x.a })));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="heading-page text-[#153B24]">{d.h1}</h1>
        <div className="mt-10">
          <FaqAccordion items={d.items.map((x) => ({ question: x.q, answer: x.a }))} />
        </div>
        <div className="mt-10 flex gap-3">
          <Link href="/request-quote" className="rounded-full bg-[#394B40] px-6 py-3 text-sm font-semibold text-white">
            Request a Quote
          </Link>
          <Link href="/contact" className="rounded-full border border-[#DED8CE] bg-white px-6 py-3 text-sm font-semibold text-[#292B28]">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
