import type { ProductRecord } from "../types";

export const FRANKINCENSE_ESSENTIAL_OIL: ProductRecord = {
    id: "prod-15",
    slug: "frankincense-essential-oil",
    skuPrefix: "BPM-FRK",
    botanicalOrMaterialName: "Boswellia Olibanum Resin Essential Oil",
    primaryCategory: "botanical-oils",
    categories: ["botanical-oils", "facial-care"],
    applications: ["facial-care", "body-care"],
    formatType: "oil",
    featured: false,
    hasAuthenticPhoto: true,
    images: ["/images/products/frankincense-essential-oil.webp"],
    packagingOptions: [
      "10ml / 30ml Amber Glass Dropper",
      "500ml / 1L / 5L Aluminium Flask",
    ],
    relatedSlugs: ["moroccan-argan-oil", "prickly-pear-seed-oil", "moroccan-rose-water"],
    relatedArticleSlugs: ["frankincense-essential-oil-botanical-identity", "product-documentation-guide"],
    locales: {
      en: {
        name: "Frankincense Essential Oil",
        h1: "Frankincense Essential Oil for Cosmetic Formulations",
        seoTitle: "Frankincense Essential Oil | Wholesale Cosmetic Ingredient",
        seoDescription:
          "Steam-distilled Boswellia frankincense essential oil for aromatherapy and diluted cosmetic formulations. Species verification, IFRA and SDS safety guidance.",
        shortDescription:
          "Concentrated Boswellia resin essential oil supplied for aromatherapy and properly diluted cosmetic skin and body formulations.",
        overview: [
          "Frankincense Essential Oil (Olibanum Oil) is steam-distilled from aromatic oleo-gum resin harvested from Boswellia trees (such as Boswellia carterii or Boswellia sacra, with exact botanical species and resin origin confirmed on each batch COA/TDS). Because Boswellia trees are not native to Morocco, we state resin origin honestly rather than claiming Moroccan botanical origin.",
          "Unlike fixed carrier oils such as Argan or Prickly Pear Seed Oil, Frankincense Essential Oil is a volatile aromatic concentrate that must be diluted in a carrier oil or emulsion base and documented with SDS and IFRA allergen/usage limits.",
        ],
        originAndIdentity:
          "Distilled from Boswellia resin; exact Boswellia species and resin origin confirmed per batch.",
        compositionAndGrade:
          "100% pure steam-distilled essential oil (distinct from synthetic fragrance oils or macerated resin infusions).",
        extractionOrPreparation:
          "Steam distillation of cleaned Boswellia oleo-gum resin.",
        cosmeticApplications: [
          {
            title: "Diluted Facial and Body Oil Blends",
            description:
              "Added at low cosmetic percentages (typically 0.5%–2% depending on IFRA category) to Argan or Prickly Pear carrier oils.",
          },
          {
            title: "Spa Aromatherapy and Massage Oils",
            description:
              "Imparts a warm, resinous-citrus woody aroma to relaxation body oils and balms.",
          },
        ],
        characteristicsAndBenefits: [
          "Genuine steam-distilled essential oil—clearly distinguished from fragrance oils.",
          "Warm balsamic, slightly citrus-woody aromatic profile.",
          "Supplied with SDS and allergen breakdown for cosmetic safety assessment.",
        ],
        formatsAndPackaging: [
          "Private Label: 10 ml and 30 ml amber glass dropper bottles with orifice reducer.",
          "Bulk: 500 ml, 1 L, and 5 L sealed aluminium flasks.",
        ],
        qualityAndDocumentation: [
          "Batch COA, Safety Data Sheet (SDS), IFRA conformity statement, and INCI/allergen listing.",
        ],
        wholesalePurchasing: [
          "Available from 500 ml bulk flasks and 10 ml private-label bottles.",
        ],
        privateLabelOptions: [
          "10 ml / 30 ml dropper bottles with mandatory dilution and hazard/precaution labeling.",
        ],
        usageAndPrecautions: [
          "Do NOT apply undiluted to skin. Dilute appropriately in a carrier oil according to IFRA and cosmetic safety guidelines.",
          "External aromatic/cosmetic use only. Keep out of reach of children and avoid eyes; do not make medical claims.",
        ],
        storageGuidelines:
          "Store in tightly sealed amber glass or aluminium flasks below 20°C away from heat and ignition sources.",
        specs: [
          { label: "Botanical Genus", value: "Boswellia (species verified per batch)" },
          { label: "Type", value: "Steam-Distilled Essential Oil" },
          { label: "Aroma", value: "Warm, balsamic, woody with subtle citrus top notes" },
          { label: "Dilution", value: "Must be diluted prior to topical cosmetic application" },
        ],
        faqs: [
          {
            question: "Does Frankincense Essential Oil grow in Morocco?",
            answer:
              "No. Boswellia resin is native to regions such as East Africa, the Arabian Peninsula, and India. We verify the exact Boswellia species and resin origin on batch documentation.",
          },
          {
            question: "Can Frankincense Essential Oil be applied directly to skin?",
            answer:
              "No. As a concentrated volatile essential oil, it must be diluted in a suitable carrier oil or cosmetic base within IFRA safety limits.",
          },
        ],
        imageAlt: "Frankincense Essential Oil in amber glass bottle",
      },
      fr: {
        name: "Huile essentielle d'encens (Oliban)",
        h1: "Huile Essentielle d'Encens (Oliban) pour Formulations Cosmétiques",
        seoTitle: "Huile Essentielle d'Encens (Oliban) | Ingrédient Cosmétique",
        seoDescription:
          "Huile essentielle d'encens Boswellia distillée à la vapeur pour formulations cosmétiques diluées et aromathérapie. FDS, IFRA et espèce vérifiée par lot.",
        shortDescription:
          "Huile essentielle concentrée de résine de Boswellia pour aromathérapie et formulations cosmétiques diluées.",
        overview: [
          "L'huile essentielle d'encens (oliban) est obtenue par distillation à la vapeur de la résine de Boswellia (espèce et origine de la résine confirmées par lot, car le Boswellia n'est pas originaire du Maroc). Contrairement aux huiles végétales, elle doit toujours être diluée avant application cutanée.",
        ],
        originAndIdentity: "Résine de Boswellia distillée ; espèce exacte précisée sur le COA.",
        compositionAndGrade: "100 % huile essentielle pure distillée à la vapeur.",
        extractionOrPreparation: "Distillation à la vapeur de résine d'oliban.",
        cosmeticApplications: [
          { title: "Soins Dilués et Huiles Spa", description: "Incorporée à faible dosage dans des huiles végétales selon les limites IFRA." },
        ],
        characteristicsAndBenefits: [
          "Huile essentielle pure (non parfum synthétique).",
          "Fournie avec FDS (SDS) et certificat IFRA.",
        ],
        formatsAndPackaging: [
          "Marque blanche : flacons ambrés compte-gouttes 10 ml et 30 ml.",
          "Vrac : estagnons aluminium 500 ml, 1 L et 5 L.",
        ],
        qualityAndDocumentation: ["COA, FDS (SDS), déclaration IFRA et liste d'allergènes."],
        wholesalePurchasing: ["Disponible dès 500 ml en estagnon aluminium."],
        privateLabelOptions: ["Flacons 10 ml / 30 ml avec mentions de dilution obligatoires."],
        usageAndPrecautions: ["Ne jamais appliquer pure sur la peau. Respecter les dosages de dilution IFRA."],
        storageGuidelines: "Conserver au frais (< 20 °C) à l'abri de la lumière et de la chaleur.",
        specs: [
          { label: "Genre Botanique", value: "Boswellia (espèce vérifiée par lot)" },
          { label: "Type", value: "Huile essentielle distillée à la vapeur" },
          { label: "Dilution", value: "Dilution obligatoire avant usage cutané" },
        ],
        faqs: [
          {
            question: "L'encens Boswellia pousse-t-il au Maroc ?",
            answer: "Non, la résine provient des zones de production de Boswellia ; l'espèce et l'origine sont indiquées sur la fiche de lot.",
          },
        ],
        imageAlt: "Flacon d'huile essentielle d'encens oliban",
      },
      ar: {
        name: "زيت اللبان الذكر العطري",
        h1: "زيت اللبان الذكر العطري للتركيبات التجميلية",
        seoTitle: "زيت اللبان الذكر العطري | مكون تجميلي بالجملة",
        seoDescription:
          "زيت اللبان الذكر العطري المقطر بالبخار من راتنج Boswellia للتركيبات التجميلية المخففة مع تحديد النوع النباتي وبيانات السلامة.",
        shortDescription:
          "زيت عطري مركز مقطر من راتنج اللبان الذكر (Boswellia) للاستخدام في التركيبات التجميلية المخففة.",
        overview: [
          "يُستخلص زيت اللبان الذكر العطري بالتقطير بالبخار من راتنج أشجار Boswellia (مع تأكيد النوع والمنشأ في شهادة التحليل لكل دفعة، حيث لا ينبت اللبان في المغرب). وبصفته زيتاً عطرياً مركزاً، يجب تخفيفه دائماً في زيت حامل قبل ملامسة البشرة.",
        ],
        originAndIdentity: "راتنج Boswellia مقطر؛ يُحدد النوع والمنشأ الدقيقان لكل دفعة.",
        compositionAndGrade: "زيت عطري نقي 100% مقطر بالبخار (وليس زيتاً عطرياً صناعياً).",
        extractionOrPreparation: "تقطير بالبخار لراتنج اللبان المنقى.",
        cosmeticApplications: [
          { title: "الزيوت العطرية المخففة", description: "يُضاف بنسب منخفضة إلى زيت الأركان أو التين الشوكي وفق معايير IFRA." },
        ],
        characteristicsAndBenefits: [
          "زيت عطري مقطر نقي وليس عطراً صناعياً.",
          "مرفق بصحيفة السلامة SDS وبيانات IFRA.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: قوارير عنبرية 10 و30 مل.",
          "الجملة: عبوات ألمنيوم 500 مل و1 لتر و5 لتر.",
        ],
        qualityAndDocumentation: ["COA، SDS، بيان IFRA وقائمة المواد المسببة للحساسية."],
        wholesalePurchasing: ["متاح من 500 مل في عبوات ألمنيوم."],
        privateLabelOptions: ["قوارير 10 و30 مل مع تحذيرات التخفيف النظامية."],
        usageAndPrecautions: ["لا يُوضع مركزاً على البشرة أبداً؛ يجب تخفيفه وفق إرشادات السلامة التجميلية."],
        storageGuidelines: "يُحفظ في عبوات محكمة أقل من 20°م بعيداً عن الحرارة.",
        specs: [
          { label: "الجنس النباتي", value: "Boswellia (موثق حسب الدفعة)" },
          { label: "النوع", value: "زيت عطري مقطر بالبخار" },
          { label: "التخفيف", value: "يلزم التخفيف قبل الاستعمال التجميلي" },
        ],
        faqs: [
          {
            question: "هل يُستخرج زيت اللبان الذكر من أشجار مغربية؟",
            answer: "لا، أشجار Boswellia ليست متوطنة في المغرب، ونوثق المنشأ الفعلي للراتنج والنوع النباتي في بطاقة كل دفعة.",
          },
        ],
        imageAlt: "زيت اللبان الذكر العطري في قارورة عنبرية",
      },
      es: {
        name: "Aceite esencial de incienso",
        h1: "Aceite Esencial de Incienso (Olíbano) para Cosmética",
        seoTitle: "Aceite Esencial de Incienso | Ingrediente Cosmético Mayorista",
        seoDescription:
          "Aceite esencial de Boswellia destilado al vapor para aromaterapia y cosmética diluida. Especie verificada, SDS y guía IFRA.",
        shortDescription:
          "Aceite esencial concentrado de resina de Boswellia para aromaterapia y formulaciones cosméticas debidamente diluidas.",
        overview: [
          "El aceite esencial de incienso (olíbano) se destila al vapor de resina de Boswellia (confirmando especie y origen en cada lote). Debe diluirse siempre en un aceite portador según límites IFRA.",
        ],
        originAndIdentity: "Resina de Boswellia destilada; especie y origen confirmados por lote.",
        compositionAndGrade: "100 % aceite esencial puro destilado al vapor.",
        extractionOrPreparation: "Destilación al vapor de resina de olíbano.",
        cosmeticApplications: [
          { title: "Mezclas Diluidas", description: "Dosificado en aceites portadores según normativa IFRA." },
        ],
        characteristicsAndBenefits: [
          "Aceite esencial puro destilado al vapor.",
          "Documentación SDS e IFRA disponible.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: frascos ámbar de 10 ml y 30 ml.",
          "Granel: envases de aluminio de 500 ml, 1 L y 5 L.",
        ],
        qualityAndDocumentation: ["COA, SDS, declaración IFRA y alérgenos."],
        wholesalePurchasing: ["Disponible desde 500 ml en aluminio."],
        privateLabelOptions: ["Frascos de 10 ml y 30 ml con advertencias de dilución."],
        usageAndPrecautions: ["No aplicar puro sobre la piel. Diluir conforme a límites IFRA."],
        storageGuidelines: "Guardar por debajo de 20 °C lejos de fuentes de calor.",
        specs: [
          { label: "Género Botánico", value: "Boswellia (según lote)" },
          { label: "Tipo", value: "Aceite esencial destilado al vapor" },
          { label: "Dilución", value: "Requiere dilución previa al uso tópico" },
        ],
        faqs: [
          {
            question: "¿Se puede aplicar sin diluir?",
            answer: "No, es un aceite esencial concentrado que debe diluirse en un aceite portador.",
          },
        ],
        imageAlt: "Aceite esencial de incienso en frasco ámbar",
      },
    },
};
