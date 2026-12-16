import type { AppLocale } from "@/i18n/routing";
import type { ApplicationSlug, ProductFormatType } from "@/data/products/types";

export const SELECTOR_LABELS: Record<
  AppLocale,
  {
    appLabel: string;
    formatLabel: string;
    modeLabel: string;
    allApps: string;
    allFormats: string;
    wholesaleMode: string;
    privateLabelMode: string;
    apps: Record<ApplicationSlug, string>;
    formats: Record<"oil" | "powder" | "soap_clay" | "accessory_balm", string>;
    whyMatch: string;
    addToShortlist: string;
    inShortlist: string;
    viewProduct: string;
    transferCta: string;
    resultsCount: string;
  }
> = {
  en: {
    appLabel: "1. Intended Application",
    formatLabel: "2. Product Format",
    modeLabel: "3. Purchasing Model",
    allApps: "All Applications",
    allFormats: "All Formats",
    wholesaleMode: "Bulk and Wholesale",
    privateLabelMode: "Private Label / Branded",
    apps: {
      "facial-care": "Facial Care",
      "hair-care": "Hair Care",
      "body-care": "Body Care",
      hammam: "Hammam Ritual",
      "traditional-colour-cosmetics": "Traditional Colour",
    },
    formats: {
      oil: "Oils and Hydrosols",
      powder: "Powders and Botanicals",
      soap_clay: "Black Soap and Clays",
      accessory_balm: "Accessories and Balms",
    },
    whyMatch: "Application fit:",
    addToShortlist: "Add to Shortlist",
    inShortlist: "In Shortlist",
    viewProduct: "Full Specs",
    transferCta: "Proceed to Quotation",
    resultsCount: "matching product families",
  },
  fr: {
    appLabel: "1. Application Prévue",
    formatLabel: "2. Format Produit",
    modeLabel: "3. Modèle d'Achat",
    allApps: "Toutes Applications",
    allFormats: "Tous Formats",
    wholesaleMode: "Vrac et Gros",
    privateLabelMode: "Marque Blanche",
    apps: {
      "facial-care": "Visage",
      "hair-care": "Cheveux",
      "body-care": "Corps",
      hammam: "Hammam",
      "traditional-colour-cosmetics": "Couleur Traditionnelle",
    },
    formats: {
      oil: "Huiles et Eaux Florales",
      powder: "Poudres et Plantes",
      soap_clay: "Savon Noir et Argiles",
      accessory_balm: "Accessoires et Baumes",
    },
    whyMatch: "Adéquation :",
    addToShortlist: "Ajouter à la Liste",
    inShortlist: "Ajouté",
    viewProduct: "Fiche Technique",
    transferCta: "Passer au Devis",
    resultsCount: "familles correspondantes",
  },
  ar: {
    appLabel: "1. التطبيق التجميلي",
    formatLabel: "2. صيغة المنتج",
    modeLabel: "3. نمط الشراء",
    allApps: "جميع التطبيقات",
    allFormats: "جميع الصيغ",
    wholesaleMode: "جملة وكميات كبيرة",
    privateLabelMode: "علامة تجارية خاصة",
    apps: {
      "facial-care": "العناية بالوجه",
      "hair-care": "العناية بالشعر",
      "body-care": "العناية بالجسم",
      hammam: "الحمام المغربي",
      "traditional-colour-cosmetics": "ألوان تجميل تقليدية",
    },
    formats: {
      oil: "الزيوت والمياه الزهرية",
      powder: "المساحيق والأعشاب",
      soap_clay: "الصابون البلدي والطين",
      accessory_balm: "الإكسسوارات والمرطبات",
    },
    whyMatch: "سبب التوافق:",
    addToShortlist: "أضف للقائمة",
    inShortlist: "في القائمة",
    viewProduct: "التفاصيل",
    transferCta: "متابعة لطلب السعر",
    resultsCount: "منتجات مطابقة",
  },
  es: {
    appLabel: "1. Aplicación Prevista",
    formatLabel: "2. Formato de Producto",
    modeLabel: "3. Modelo de Compra",
    allApps: "Todas las Aplicaciones",
    allFormats: "Todos los Formatos",
    wholesaleMode: "Granel y Mayorista",
    privateLabelMode: "Marca Blanca",
    apps: {
      "facial-care": "Cuidado Facial",
      "hair-care": "Cuidado Capilar",
      "body-care": "Cuidado Corporal",
      hammam: "Hammam",
      "traditional-colour-cosmetics": "Color Tradicional",
    },
    formats: {
      oil: "Aceites e Hidrolatos",
      powder: "Polvos y Botánicos",
      soap_clay: "Jabón Negro y Arcillas",
      accessory_balm: "Accesorios y Bálsamos",
    },
    whyMatch: "Ajuste:",
    addToShortlist: "Añadir a Lista",
    inShortlist: "En Lista",
    viewProduct: "Ficha Completa",
    transferCta: "Ir al Presupuesto",
    resultsCount: "familias coincidentes",
  },
};

export function matchesFormatGroup(
  formatType: ProductFormatType,
  group: "all" | "oil" | "powder" | "soap_clay" | "accessory_balm"
) {
  if (group === "all") return true;
  if (group === "oil") return formatType === "oil" || formatType === "hydrosol";
  if (group === "powder") return formatType === "powder" || formatType === "botanical";
  if (group === "soap_clay") return formatType === "soap" || formatType === "clay";
  return formatType === "accessory" || formatType === "balm";
}

