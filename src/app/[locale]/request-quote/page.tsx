import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { SITE_CONFIG } from "@/lib/site-config";

const QUOTE_PAGE_COPY: Record<
  AppLocale,
  {
    seoTitle: string;
    seoDescription: string;
    h1: string;
    intro: string;
    directTitle: string;
  }
> = {
  en: {
    seoTitle: "Request a Wholesale or Private Label Quote | Beauty Products Morocco",
    seoDescription:
      "Build your multi-product Moroccan beauty quotation shortlist and request bulk or private-label pricing from our Marrakech export desk.",
    h1: "Request a B2B Quotation",
    intro:
      "Review your shortlisted products, adjust quantities and packaging preferences, and submit your inquiry directly to our Marrakech export desk.",
    directTitle: "Direct Export Desk",
  },
  fr: {
    seoTitle: "Demander un Devis Gros ou Marque Blanche | Beauty Products Morocco",
    seoDescription:
      "Préparez votre sélection multi-produits et demandez un devis gros ou marque blanche à notre bureau export à Marrakech.",
    h1: "Demander un Devis B2B",
    intro:
      "Vérifiez votre liste de produits, ajustez les quantités et conditionnements et transmettez votre demande à Marrakech.",
    directTitle: "Bureau Export Direct",
  },
  ar: {
    seoTitle: "طلب عرض سعر جملة أو علامة خاصة | Beauty Products Morocco",
    seoDescription:
      "راجع قائمة المنتجات المختارة وحدد الكميات والتغليف لإرسال طلب التسعير إلى مكتب التصدير في مراكش.",
    h1: "طلب عرض سعر للأعمال",
    intro:
      "راجع منتجاتك المختارة وعدّل الكميات وخيارات التغليف لإرسال طلبك إلى فريق التصدير.",
    directTitle: "مكتب التصدير المباشر",
  },
  es: {
    seoTitle: "Solicitar Presupuesto Mayorista o Marca Blanca | Beauty Products Morocco",
    seoDescription:
      "Revise su lista de productos marroquíes, ajuste cantidades y envases y envíe su solicitud a nuestra oficina de Marrakech.",
    h1: "Solicitar Presupuesto B2B",
    intro:
      "Revise los productos seleccionados, ajuste cantidades y envases y envíe su consulta a nuestro equipo de exportación.",
    directTitle: "Oficina de Exportación",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const c = QUOTE_PAGE_COPY[appLocale];
  return buildPageMetadata({
    locale: appLocale,
    path: "/request-quote",
    title: c.seoTitle,
    description: c.seoDescription,
  });
}

export default async function RequestQuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const c = QUOTE_PAGE_COPY[appLocale];

  return (
    <>
      {/* Matching Dark Rounded-Bottom Hero */}
      <section className="organica-footer-bg rounded-b-[28px] py-14 text-[#F7F8EF] shadow-[0_18px_45px_-20px_rgba(16,45,28,0.45)] sm:rounded-b-[40px] sm:py-16 lg:rounded-b-[48px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="heading-hero text-white">{c.h1}</h1>
            <p className="mt-4 text-base leading-relaxed text-[#E7EED0] sm:text-lg">
              {c.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Quotation Form + Direct Desk */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactFormClient locale={appLocale} />
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#153B24]">
                {c.directTitle}
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[#153B24]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="font-semibold text-[#153B24] hover:underline"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                    className="font-semibold text-[#153B24]"
                    dir="ltr"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                  <span className="text-[#425B47]">
                    {SITE_CONFIG.contact.address}
                    <br />
                    <span className="text-xs">{SITE_CONFIG.contact.factoryNote}</span>
                  </span>
                </li>
              </ul>

              <div className="mt-6 border-t border-[#E6ECE0] pt-5">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#153B24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2E6A41]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
