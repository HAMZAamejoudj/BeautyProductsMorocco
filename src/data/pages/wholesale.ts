import type { AppLocale } from "@/i18n/routing";
import type { EditorialPageData } from "./types";

export const WHOLESALE_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "Moroccan Beauty Products Wholesale | Bulk and Mixed-SKU Export",
    seoDescription:
      "Wholesale supply of 16 Moroccan beauty product families in bulk drums, spa pails, and retail-ready formats. Mixed orders from Marrakech.",
    eyebrow: "B2B Wholesale Supply",
    h1: "Wholesale Moroccan Beauty Products and Bulk Ingredients",
    intro:
      "We supply international spas, apothecary retailers, cosmetic formulators, and regional distributors with bulk ingredients, spa back-bar containers, and finished retail-ready SKUs across 16 product families.",
    blocks: [
      {
        id: "formats",
        heading: "Bulk Ingredients, Finished Products and Accessories",
        paragraphs: [
          "Buyers can source raw cosmetic-grade oils (1 L, 5 L, 25 L, 200 L drums), bulk clays and botanical powders (1 kg to 25 kg sacks), spa Savon Beldi pails (5 kg to 25 kg), or finished retail-ready bottles and Kessa gloves.",
        ],
      },
      {
        id: "mixed-orders",
        heading: "Mixed-Product Purchasing and MOQ Clarity",
        paragraphs: [
          "Rather than forcing single-SKU container loads, our Marrakech export desk consolidates mixed-product wholesale orders. Minimum order quantities vary by product format and packaging tier—bulk trials typically start from 1 L / 1 kg or 5 L / 5 kg, with exact tier pricing confirmed per quotation.",
        ],
      },
      {
        id: "export-logistics",
        heading: "Samples, Documentation and Export Preparation",
        paragraphs: [
          "Sample evaluation kits can be dispatched prior to bulk commitment. Export shipments include Commercial Invoice, Packing List, Certificate of Origin, and applicable COA / TDS / SDS files tailored to your destination country's import requirements.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "Vente en Gros Produits de Beauté Marocains | Vrac et Export",
    seoDescription:
      "Approvisionnement en gros de 16 familles de produits marocains : bidons vrac, seaux spa et formats retail en commandes mixtes depuis Marrakech.",
    eyebrow: "Approvisionnement B2B",
    h1: "Vente en Gros de Produits de Beauté Marocains",
    intro:
      "Nous fournissons spas, boutiques, formulateurs et distributeurs internationaux en matières premières vrac, formats cabines et produits prêts à vendre.",
    blocks: [
      {
        id: "formats",
        heading: "Vrac, Produits Finis et Accessoires",
        paragraphs: [
          "Huiles cosmétiques de 1 L à 200 L, argiles et poudres en sacs de 1 kg à 25 kg, seaux de Savon Noir et gants Kessa.",
        ],
      },
      {
        id: "mixed-orders",
        heading: "Commandes Mixtes et MOQ Réalistes",
        paragraphs: [
          "Consolidez plusieurs références depuis notre bureau de Marrakech. Les MOQ varient selon le contenant et sont confirmés sur devis.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "بيع منتجات التجميل المغربية بالجملة | توريد وتصدير من مراكش",
    seoDescription:
      "توريد بالجملة لـ 16 عائلة من منتجات التجميل المغربية بعبوات المصانع والمنتجعات مع إمكانية الطلبات المختلطة.",
    eyebrow: "التوريد التجاري بالجملة",
    h1: "البيع بالجملة لمنتجات التجميل المغربية والمكونات الخام",
    intro:
      "نوفر للمنتجعات والمتاجر ومصانع التجميل والموزعين الدوليين مواد خام بالجملة وعبوات سبا ومنتجات جاهزة للتسويق.",
    blocks: [
      {
        id: "formats",
        heading: "المواد الخام والمنتجات الجاهزة",
        paragraphs: [
          "زيوت تجميلية من 1 لتر إلى براميل 200 لتر، طين ومساحيق من 1 كجم إلى 25 كجم، سطول الصابون البلدي وأكياس الحمام.",
        ],
      },
      {
        id: "mixed-orders",
        heading: "الطلبات المختلطة والحد الأدنى للطلب",
        paragraphs: [
          "يمكن دمج عدة منتجات في شحنة تصدير واحدة من مكتبنا في مراكش، وتُحدد الحدود الدنيا بدقة في عرض السعر.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Venta al por Mayor de Belleza Marroquí | Granel y Exportación",
    seoDescription:
      "Suministro mayorista de 16 familias de belleza marroquí a granel, cubos de spa y formatos listos para venta en pedidos mixtos.",
    eyebrow: "Suministro Mayorista B2B",
    h1: "Venta al por Mayor de Productos de Belleza Marroquíes",
    intro:
      "Abastecemos a spas, tiendas, formuladores y distribuidores con ingredientes a granel y formatos terminados.",
    blocks: [
      {
        id: "formats",
        heading: "Granel, Productos Terminados y Accesorios",
        paragraphs: [
          "Aceites desde 1 L hasta bidones de 200 L, arcillas y polvos en sacos de 1 kg a 25 kg, cubos de Jabón Negro y guantes Kessa.",
        ],
      },
      {
        id: "mixed-orders",
        heading: "Pedidos Mixtos y MOQ Claros",
        paragraphs: [
          "Consolide varias referencias en un mismo envío desde Marrakech con MOQ confirmados por presupuesto.",
        ],
      },
    ],
  },
};
