import type { AppLocale } from "@/i18n/routing";
import type { EditorialPageData } from "./types";

export const PRIVATE_LABEL_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "Private Label Moroccan Beauty Products | Custom Branding and Packaging",
    seoDescription:
      "Launch your own Moroccan skincare, haircare, or hammam line with UV-protective glass, kraft pouches, compliant INCI labeling, and transparent MOQs.",
    eyebrow: "Branded Product Development",
    h1: "Private Label Moroccan Beauty Collections",
    intro:
      "Our Private Label program turns verified Moroccan oils, clays, floral waters, Savon Beldi, lip balms, and hammam accessories into retail-ready SKUs carrying your brand identity—operated alongside our sister production capabilities at Moroccan Organica.",
    blocks: [
      {
        id: "distinction",
        heading: "Raw Supply vs. Packaged Wholesale vs. Private Label",
        paragraphs: [
          "We clearly distinguish three purchasing models: (1) Raw Bulk Supply for manufacturers filling in-house, (2) Unbranded Packaged Wholesale for spas and bulk retailers, and (3) Full Private Label where we fill, seal, label, and batch-code retail containers to your specification.",
        ],
      },
      {
        id: "packaging",
        heading: "Packaging Materials and Container Options",
        paragraphs: [
          "Select from 10 ml–100 ml amber or frosted glass dropper bottles for oils and essential oils, 50 ml–200 ml mist spray bottles for Rose Water, 100 g–500 g wide-mouth jars for Black Soap and clays, moisture-barrier kraft stand-up pouches for powders, twist tubes/tins for Argan Oil Lip Balm, and custom kraft sleeves for Kessa gloves.",
        ],
      },
      {
        id: "moq-compliance",
        heading: "Realistic MOQs, Samples and Market Compliance",
        paragraphs: [
          "Minimum order quantities depend on the specific container, closure, and label print run rather than a blanket one-size-fits-all figure. Sample evaluation is encouraged before label printing, and we provide INCI, COA, TDS, and SDS data to support your EU, UK, US, or GCC regulatory filings.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "Marque Blanche Cosmétique Marocaine | Packaging et Étiquetage",
    seoDescription:
      "Lancez votre marque de beauté marocaine : flacons verre ambré, sachets kraft, étiquetage INCI conforme et MOQ réalistes.",
    eyebrow: "Développement de Marque",
    h1: "Services Marque Blanche Beauté Marocaine",
    intro:
      "Transformez nos huiles, argiles, eaux florales, savons noirs et baumes en gammes prêtes à vendre sous votre propre marque.",
    blocks: [
      {
        id: "distinction",
        heading: "Vrac vs Gros Neutre vs Marque Blanche",
        paragraphs: [
          "Nous distinguons clairement la matière première en vrac, le gros sans étiquette et la marque blanche complète avec remplissage, scellage et étiquetage.",
        ],
      },
      {
        id: "packaging",
        heading: "Contenants et Matériaux",
        paragraphs: [
          "Verre ambré 10–100 ml, vaporisateurs 50–200 ml, pots 100–500 g, sachets kraft barrière, sticks lèvres et bandeaux Kessa.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "العلامة التجارية الخاصة لمنتجات التجميل المغربية | التعبئة والتغليف",
    seoDescription:
      "أطلق علامتك التجارية الخاصة من منتجات التجميل المغربية بعبوات زجاجية وأكياس كرافت وملصقات متوافقة مع INCI.",
    eyebrow: "بناء العلامات التجارية",
    h1: "خدمات العلامة التجارية الخاصة للتجميل المغربي",
    intro:
      "نحول الزيوت والطين والمياه الزهرية والصابون البلدي ومرطب الشفاه إلى منتجات نهائية جاهزة للبيع تحمل هويتك التجارية.",
    blocks: [
      {
        id: "distinction",
        heading: "التمييز بين الجملة الخام والعلامة الخاصة",
        paragraphs: [
          "نفصل بوضوح بين توريد المواد الخام، والتوريد المعبأ دون ملصق، وخدمة العلامة الخاصة الكاملة بالتعبئة والختم والملصقات.",
        ],
      },
      {
        id: "packaging",
        heading: "خيارات العبوات والمواد",
        paragraphs: [
          "قوارير زجاجية عنبرية 10–100 مل، بخاخات 50–200 مل، عبوات 100–500 جم، أكياس كرافت، أنابيب مرطب الشفاه وأغلفة كيس الحمام.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Marca Blanca Cosmética Marroquí | Envases y Etiquetado",
    seoDescription:
      "Lance su propia línea de belleza marroquí con frascos ámbar, bolsas kraft, etiquetado INCI conforme y MOQ transparentes.",
    eyebrow: "Desarrollo de Marca",
    h1: "Servicios de Marca Blanca de Belleza Marroquí",
    intro:
      "Convierta nuestros aceites, arcillas, aguas florales, jabón negro y bálsamos en referencias listas para venta bajo su marca.",
    blocks: [
      {
        id: "distinction",
        heading: "Granel vs. Mayorista Neutro vs. Marca Blanca",
        paragraphs: [
          "Diferenciamos el suministro a granel, el mayorista sin etiqueta y la marca blanca completa con llenado, sellado y etiquetado.",
        ],
      },
      {
        id: "packaging",
        heading: "Envases Disponibles",
        paragraphs: [
          "Vidrio ámbar de 10–100 ml, pulverizadores de 50–200 ml, tarros de 100–500 g, bolsas kraft y sticks labiales.",
        ],
      },
    ],
  },
};
