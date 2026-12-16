import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

const CONTACT_COPY: Record<
  AppLocale,
  {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    channelsTitle: string;
    inquiriesTitle: string;
    inquiries: string[];
    quoteBtn: string;
  }
> = {
  en: {
    seoTitle: "Contact Beauty Products Morocco | Marrakech Export Desk",
    seoDescription: "Contact Beauty Products Morocco (affiliated with Moroccan Organica) in Marrakesh for wholesale pricing, private label, samples, and COA/SDS documentation.",
    eyebrow: "Direct Commercial Desk",
    h1: "Contact Our Marrakech Export Team",
    intro: "Reach our commercial team directly for wholesale price lists, private-label packaging guidance, sample evaluation dispatches, or batch documentation requests.",
    channelsTitle: "Verified Company and Export Details",
    inquiriesTitle: "Supported B2B Inquiries",
    inquiries: [
      "Mixed-product wholesale quotations (1 L / 1 kg to 200 L drums)",
      "Private Label bottle, jar, and kraft-pouch development",
      "Sample evaluation kits prior to bulk commitment",
      "Batch COA, TDS, SDS, and INCI documentation requests",
    ],
    quoteBtn: "Open Quotation Shortlist Form",
  },
  fr: {
    seoTitle: "Contact | Beauty Products Morocco — Marrakech",
    seoDescription: "Contactez notre bureau export à Marrakech (affilié à Moroccan Organica) pour devis gros, marque blanche, échantillons et documents COA/SDS.",
    eyebrow: "Bureau Commercial Direct",
    h1: "Contacter Notre Équipe Export à Marrakech",
    intro: "Contactez notre équipe pour vos tarifs de gros, projets marque blanche, envois d'échantillons ou demandes de fiches techniques.",
    channelsTitle: "Coordonnées Vérifiées",
    inquiriesTitle: "Demandes B2B Traitées",
    inquiries: [
      "Devis vente en gros et commandes mixtes",
      "Projets marque blanche et conditionnement",
      "Envoi d'échantillons d'évaluation",
      "Demandes de COA, TDS, FDS (SDS) et INCI",
    ],
    quoteBtn: "Ouvrir le Formulaire de Devis",
  },
  ar: {
    seoTitle: "اتصل بنا | Beauty Products Morocco — مكتب مراكش",
    seoDescription: "تواصل مع مكتب التصدير في مراكش (بالتعاون مع Moroccan Organica) لطلبات الجملة والعلامة الخاصة والعينات ووثائق الجودة.",
    eyebrow: "التواصل التجاري المباشر",
    h1: "تواصل مع فريق التصدير في مراكش",
    intro: "تواصل معنا لطلبات أسعار الجملة، مشاريع العلامة الخاصة، إرسال العينات أو طلب وثائق الجودة.",
    channelsTitle: "بيانات الشركة والتصدير الموثقة",
    inquiriesTitle: "الاستفسارات المدعومة للأعمال",
    inquiries: [
      "عروض أسعار الجملة والشحنات المختلطة",
      "مشاريع العلامة التجارية الخاصة والتغليف",
      "طلبات عينات التقييم",
      "طلبات شهادات COA وTDS وSDS وINCI",
    ],
    quoteBtn: "فتح نموذج طلب عرض السعر",
  },
  es: {
    seoTitle: "Contacto | Beauty Products Morocco — Marrakech",
    seoDescription: "Contacte con nuestra oficina en Marrakech (afiliada a Moroccan Organica) para presupuestos mayoristas, marca blanca, muestras y documentación.",
    eyebrow: "Contacto Comercial Directo",
    h1: "Contacte con Nuestro Equipo de Exportación",
    intro: "Escriba a nuestro equipo para listas mayoristas, proyectos de marca blanca, envío de muestras o documentación técnica.",
    channelsTitle: "Datos Verificados de la Empresa",
    inquiriesTitle: "Consultas B2B Atendidas",
    inquiries: [
      "Presupuestos mayoristas y cargas mixtas",
      "Proyectos de marca blanca y envases",
      "Envío de muestras de evaluación",
      "Solicitudes de COA, TDS, SDS e INCI",
    ],
    quoteBtn: "Abrir Formulario de Presupuesto",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const c = CONTACT_COPY[appLocale];
  return buildPageMetadata({ locale: appLocale, path: "/contact", title: c.seoTitle, description: c.seoDescription });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const c = CONTACT_COPY[appLocale];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AE7862]">{c.eyebrow}</p>
        <h1 className="heading-page mt-2 text-[#292B28]">{c.h1}</h1>
        <p className="mt-4 text-base text-[#696B64]">{c.intro}</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ContactFormClient locale={appLocale} />
        </div>

        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-7">
            <h2 className="font-serif text-2xl font-semibold text-[#153B24]">{c.channelsTitle}</h2>
            <ul className="mt-5 space-y-4 text-sm text-[#153B24]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#5A745E]">Email</p>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="font-semibold text-[#153B24] hover:underline">
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#5A745E]">Telephone / WhatsApp</p>
                  <a href={`tel:${SITE_CONFIG.contact.phoneHref}`} className="font-semibold text-[#153B24]" dir="ltr">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6A41]" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#5A745E]">Office and Production</p>
                  <p>{SITE_CONFIG.contact.address}</p>
                  <p className="text-xs text-[#425B47]">{SITE_CONFIG.contact.factoryNote}</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#153B24] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2E6A41]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/request-quote"
                className="organica-gold-btn inline-flex items-center rounded-full px-5 py-2.5 text-xs font-bold"
              >
                {c.quoteBtn}
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#DCE4CE] bg-[#FFFEF7] p-7">
            <h2 className="font-serif text-xl font-semibold text-[#153B24]">{c.inquiriesTitle}</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-[#425B47]">
              {c.inquiries.map((inq) => (
                <li key={inq} className="rounded-xl border border-[#E6ECE0] bg-[#F9F8F5] p-3">
                  {inq}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
