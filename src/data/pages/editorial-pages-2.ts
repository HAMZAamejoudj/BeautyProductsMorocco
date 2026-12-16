import type { AppLocale } from "@/i18n/routing";
import type { EditorialPageData } from "./types";

export const QUALITY_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "Quality, Documentation and Certification Verification | Beauty Products Morocco",
    seoDescription:
      "Understand COA, TDS, SDS, INCI, and honest organic/GMP certification scope for Moroccan cosmetic imports.",
    eyebrow: "Quality and Compliance",
    h1: "Quality Verification and Export Documentation",
    intro:
      "Reliable B2B cosmetic sourcing depends on verifiable batch documentation rather than vague marketing badges. Below is our exact documentation framework and honest scope of certifications.",
    blocks: [
      {
        id: "documents",
        heading: "Core Technical Documents (Not Interchangeable)",
        paragraphs: [
          "• Certificate of Analysis (COA): Batch-specific test results covering appearance, density/acid/peroxide values (for oils) or microbiological counts (for waters and powders).",
          "• Technical Data Sheet (TDS): General product identity, botanical species, extraction/preparation method, shelf life, and storage guidelines.",
          "• Safety Data Sheet (SDS / MSDS): Transport classification, handling precautions, and emergency measures.",
          "• INCI Declaration: Standardized International Nomenclature of Cosmetic Ingredients for accurate retail labeling.",
        ],
      },
      {
        id: "certifications",
        heading: "Honest Certification Scope",
        paragraphs: [
          "Our affiliated manufacturing operations follow Good Manufacturing Practices (GMP) hygiene and batch-traceability controls. Organic certification (such as ECOCERT / USDA Organic) applies strictly to certified agricultural batches where valid certificate numbers are issued—never to textile accessories (Kessa Gloves), mineral clays (Ghassoul), or blended traditional pigments without certified status.",
          "We do not display unverified logos or imply that FDA facility registration constitutes FDA product approval.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "Qualité, Documentation et Certifications | Beauty Products Morocco",
    seoDescription:
      "Comprendre COA, TDS, FDS (SDS), INCI et le périmètre réel des certifications bio et BPF/GMP pour l'importation cosmétique.",
    eyebrow: "Qualité et Conformité",
    h1: "Vérification Qualité et Documentation Export",
    intro:
      "Un approvisionnement B2B fiable repose sur des documents de lot vérifiables et une présentation honnête des certifications.",
    blocks: [
      {
        id: "documents",
        heading: "Documents Techniques Distincts",
        paragraphs: [
          "COA (résultats analytiques d'un lot précis), TDS (spécification générale), FDS/SDS (sécurité et transport) et déclaration INCI (étiquetage réglementaire).",
        ],
      },
      {
        id: "certifications",
        heading: "Périmètre Honnête des Certifications",
        paragraphs: [
          "Nos opérations suivent les bonnes pratiques de fabrication (BPF/GMP). La certification biologique s'applique uniquement aux lots agricoles certifiés, jamais aux gants textiles Kessa ni aux argiles minérales.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "الجودة والوثائق الفنية والشهادات | Beauty Products Morocco",
    seoDescription:
      "دليل وثائق الجودة والتصدير (COA وTDS وSDS وINCI) ونطاق الشهادات العضوية وممارسات التصنيع الجيد GMP.",
    eyebrow: "الجودة والامتثال",
    h1: "التحقق من الجودة ووثائق التصدير",
    intro:
      "يعتمد التوريد الاحترافي على وثائق دفعة قابلة للتحقق وشفافية كاملة حول نطاق الشهادات.",
    blocks: [
      {
        id: "documents",
        heading: "الوثائق الفنية الأساسية",
        paragraphs: [
          "شهادة التحليل (COA) الخاصة بكل دفعة، صحيفة البيانات الفنية (TDS)، صحيفة السلامة (SDS)، وبيان المكونات (INCI).",
        ],
      },
      {
        id: "certifications",
        heading: "نطاق الشهادات الفعلي",
        paragraphs: [
          "تلتزم منشآت التصنيع بممارسات التصنيع الجيد (GMP). وتنطبق الشهادات العضوية حصراً على المدخلات الزراعية المعتمدة، ولا تنطبق على الإكسسوارات النسيجية أو الطين المعدني.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Calidad, Documentación y Certificaciones | Beauty Products Morocco",
    seoDescription:
      "Comprenda COA, TDS, SDS, INCI y el alcance real de las certificaciones orgánicas y GMP en cosmética marroquí.",
    eyebrow: "Calidad y Cumplimiento",
    h1: "Verificación de Calidad y Documentación de Exportación",
    intro:
      "La compra B2B rigurosa se basa en documentos de lote verificables y transparencia en certificaciones.",
    blocks: [
      {
        id: "documents",
        heading: "Documentos Técnicos Clave",
        paragraphs: [
          "COA (análisis de lote), TDS (ficha técnica), SDS (seguridad y transporte) y declaración INCI.",
        ],
      },
      {
        id: "certifications",
        heading: "Alcance Honesto de Certificaciones",
        paragraphs: [
          "Seguimos controles GMP. Los sellos orgánicos aplican solo a lotes agrícolas certificados, nunca a guantes textiles Kessa ni arcillas minerales.",
        ],
      },
    ],
  },
};

export const ABOUT_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "About Beauty Products Morocco | Marrakech Desk and Agadir Facility",
    seoDescription:
      "Learn about Beauty Products Morocco, operated in affiliation with Moroccan Organica from Sidi Ghanem Industrial Zone in Marrakesh with production in Agadir.",
    eyebrow: "Company Identity",
    h1: "About Beauty Products Morocco",
    intro:
      "Beauty Products Morocco is a dedicated B2B Moroccan beauty supply platform operated in direct affiliation with Moroccan Organica, connecting international brands, spas, and distributors with 16 verified product families.",
    blocks: [
      {
        id: "operations",
        heading: "Verified Operations in Marrakesh and Agadir",
        paragraphs: [
          "Our commercial and export coordination desk is located at Lot 377 N°3/6 Sidi Ghanem Zone Industrielle, 40110 Marrakesh, Morocco, while extraction, processing, and bulk preparation take place at our production facilities in Agadir.",
          "We maintain full transparency regarding our affiliation with Moroccan Organica (orders@moroccanorganica.com, +212 648-273228) rather than inventing separate shell companies or fictional factories.",
        ],
      },
      {
        id: "philosophy",
        heading: "How This Platform Adds Independent Value",
        paragraphs: [
          "Rather than functioning as a thin landing page, BeautyProductsMorocco.com is structured as an application-led B2B reference hub: organizing 16 Moroccan beauty families by cosmetic role, documenting format differences (such as Blue Nila Powder vs. Stone), separating cosmetic vs. food grades, and enabling direct multi-SKU quotation shortlists.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "À Propos | Beauty Products Morocco — Marrakech et Agadir",
    seoDescription:
      "Découvrez Beauty Products Morocco, opéré en affiliation avec Moroccan Organica depuis Sidi Ghanem à Marrakech avec production à Agadir.",
    eyebrow: "Identité Entreprise",
    h1: "À Propos de Beauty Products Morocco",
    intro:
      "Beauty Products Morocco est une plateforme B2B dédiée à l'exportation de 16 familles de beauté marocaines, opérée en affiliation directe avec Moroccan Organica.",
    blocks: [
      {
        id: "operations",
        heading: "Bureaux à Marrakech et Production à Agadir",
        paragraphs: [
          "Coordination export : Lot 377 N°3/6 Zone Industrielle Sidi Ghanem, 40110 Marrakech, Maroc. Usine de production et d'extraction située à Agadir.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "من نحن | Beauty Products Morocco — مراكش وأكادير",
    seoDescription:
      "تعرف على Beauty Products Morocco الشريكة مع Moroccan Organica انطلاقاً من سيدي غانم بمراكش ومنشآت الإنتاج في أكادير.",
    eyebrow: "هوية الشركة",
    h1: "من نحن — Beauty Products Morocco",
    intro:
      "منصة متخصصة لتوريد 16 عائلة من منتجات التجميل المغربية للأعمال، تعمل بشراكة مباشرة وشفافة مع Moroccan Organica.",
    blocks: [
      {
        id: "operations",
        heading: "مكتب مراكش ومنشأة أكادير",
        paragraphs: [
          "مكتب التنسيق والتصدير: القطعة 377 رقم 3/6 الحي الصناعي سيدي غانم، 40110 مراكش، المغرب، مع منشآت الإنتاج في أكادير.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Sobre Nosotros | Beauty Products Morocco — Marrakech y Agadir",
    seoDescription:
      "Conozca Beauty Products Morocco, operado en afiliación con Moroccan Organica desde Sidi Ghanem en Marrakech y planta en Agadir.",
    eyebrow: "Identidad Corporativa",
    h1: "Sobre Beauty Products Morocco",
    intro:
      "Plataforma B2B especializada en 16 familias de belleza marroquí, operada en afiliación directa con Moroccan Organica.",
    blocks: [
      {
        id: "operations",
        heading: "Oficina en Marrakech y Planta en Agadir",
        paragraphs: [
          "Lot 377 N°3/6 Sidi Ghanem Zone Industrielle, 40110 Marrakech, Marruecos, con instalaciones de producción en Agadir.",
        ],
      },
    ],
  },
};

export const FAQ_DATA: Record<
  AppLocale,
  { seoTitle: string; seoDescription: string; h1: string; items: { q: string; a: string }[] }
> = {
  en: {
    seoTitle: "Frequently Asked Questions | Beauty Products Morocco B2B",
    seoDescription: "Answers on wholesale MOQs, private label packaging, samples, documentation (COA/SDS), and shipping from Morocco.",
    h1: "Frequently Asked Questions",
    items: [
      { q: "What is the minimum order quantity for wholesale?", a: "Bulk trials typically start from 1 L / 1 kg or 5 L / 5 kg depending on the product, and buyers can combine multiple SKUs in one export shipment." },
      { q: "Do you offer Private Label services?", a: "Yes. We provide filled, sealed, and custom-labeled bottles, jars, pouches, lip balm tubes, and Kessa sleeves with realistic MOQs confirmed per packaging type." },
      { q: "Can we request product samples before placing a bulk order?", a: "Yes. Sample requests can be submitted via our Contact or Request a Quote forms so your team can evaluate texture, aroma, and packaging." },
      { q: "Which documents are available for customs and cosmetic compliance?", a: "Commercial Invoice, Packing List, Certificate of Origin, INCI declaration, TDS, SDS, and batch COA where applicable." },
      { q: "Are all 16 products organically certified?", a: "No. Textile accessories (Kessa Glove), mineral clays, and certain blended preparations are not organically certified. Organic documentation applies only to certified agricultural lots." },
    ],
  },
  fr: {
    seoTitle: "FAQ | Beauty Products Morocco B2B",
    seoDescription: "Réponses sur les MOQ, la marque blanche, les échantillons et la documentation export depuis le Maroc.",
    h1: "Questions Fréquentes",
    items: [
      { q: "Quel est le minimum de commande en gros ?", a: "Les essais vrac démarrent dès 1 L / 1 kg ou 5 L / 5 kg selon la référence, avec possibilité de panacher plusieurs produits." },
      { q: "Proposez-vous la marque blanche ?", a: "Oui, avec flacons, pots, sachets kraft, sticks lèvres et bandeaux Kessa personnalisés sur devis." },
      { q: "Puis-je commander des échantillons ?", a: "Oui, via notre page Contact ou Demande de Devis." },
    ],
  },
  ar: {
    seoTitle: "الأسئلة الشائعة | Beauty Products Morocco",
    seoDescription: "إجابات حول الحد الأدنى للطلب، العلامة الخاصة، العينات ووثائق التصدير من المغرب.",
    h1: "الأسئلة الشائعة",
    items: [
      { q: "ما هو الحد الأدنى للطلب بالجملة؟", a: "تبدأ الكميات التجريبية عادة من 1 أو 5 لتر/كجم حسب المنتج، مع إمكانية دمج عدة أصناف في شحنة واحدة." },
      { q: "هل تتوفر خدمة العلامة التجارية الخاصة؟", a: "نعم، نوفر التعبئة والتغليف والملصقات المخصصة بحدود طلب واقعية حسب نوع العبوة." },
      { q: "هل يمكن طلب عينات قبل الشراء بالجملة؟", a: "نعم، عبر صفحة التواصل أو طلب عرض السعر." },
    ],
  },
  es: {
    seoTitle: "Preguntas Frecuentes | Beauty Products Morocco B2B",
    seoDescription: "Respuestas sobre MOQ mayorista, marca blanca, muestras y documentación de exportación desde Marruecos.",
    h1: "Preguntas Frecuentes",
    items: [
      { q: "¿Cuál es el pedido mínimo al por mayor?", a: "Las pruebas a granel suelen partir de 1 L / 1 kg o 5 L / 5 kg según producto, con opción de cargas mixtas." },
      { q: "¿Ofrecen marca blanca?", a: "Sí, en frascos, tarros, bolsas kraft, sticks labiales y fundas Kessa." },
      { q: "¿Puedo solicitar muestras?", a: "Sí, a través de nuestras páginas de Contacto o Presupuesto." },
    ],
  },
};
