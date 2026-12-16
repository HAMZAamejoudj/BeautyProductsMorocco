import type { AppLocale } from "@/i18n/routing";
import type { EditorialPageData } from "./types";

export const BENEFITS_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "Benefits of Moroccan Beauty Ingredients | Evidence-Based Cosmetic Guide",
    seoDescription:
      "Substantive guide to the cosmetic benefits, mechanisms, traditional uses, and safety limitations of Moroccan oils, clays, hydrosols, powders, and hammam accessories.",
    eyebrow: "Cosmetic Science and Tradition",
    h1: "Understanding the Benefits and Limitations of Moroccan Beauty Ingredients",
    intro:
      "Natural cosmetic ingredients are not interchangeable, nor are they automatically hypoallergenic or medicinal. This resource distinguishes traditional Moroccan usage from verified cosmetic properties—moisturizing, emolliency, gentle cleansing, absorption, and mechanical exfoliation.",
    blocks: [
      {
        id: "natural-ingredients",
        heading: "Understanding Natural Cosmetic Ingredients",
        paragraphs: [
          "Moroccan beauty formulations span four distinct functional classes: anhydrous lipids (Argan, Prickly Pear Seed, Black Seed, Olive, and Cyperus oils), aqueous floral distillates (Rose Water), mineral and botanical powders (Ghassoul Clay, Sidr, Blue Nila, Aker Fassi, Tabrima, Saffron), and mechanical or saponified bathhouse staples (Savon Beldi and Kessa Glove).",
          "Each class delivers different cosmetic benefits because of its physical and chemical structure—fatty acids and tocopherols soften the stratum corneum, saponins and potassium salts lift surface oils, smectite clays adsorb sebum, and crêpe-woven textiles remove loose corneocytes mechanically.",
        ],
      },
      {
        id: "emollients",
        heading: "Moisturizing, Emollient and Barrier Conditioning",
        paragraphs: [
          "Cold-pressed plant oils such as Argania spinosa, Opuntia ficus-indica, Olea europaea, and Nigella sativa act as cosmetic emollients. By filling microscopic gaps between surface corneocytes and slowing transepidermal water loss when applied over damp skin, they leave skin and hair feeling softer and more supple.",
          "In finished lip care like our Argan Oil Lip Balm, combining Argan Oil with waxes creates a semi-occlusive film suited to dry climates—without making unverified anti-aging or medical claims.",
        ],
      },
      {
        id: "cleansing-exfoliation",
        heading: "Traditional Cleansing and Mechanical Exfoliation",
        paragraphs: [
          "Moroccan Black Soap (Potassium Olivate paste) emulsifies surface dirt and sebum gently in warm steam without harsh sulfate lather. Following rinsing, the textured Kessa Glove provides physical mechanical exfoliation—smoothing rough body skin solely through surface friction.",
          "Similarly, Sidr leaf powder offers mild botanical cleansing via natural leaf saponins, making it popular in sulfate-free hair-wash rituals.",
        ],
      },
      {
        id: "powders-clays",
        heading: "Mineral Absorption and Traditional Colourants",
        paragraphs: [
          "Middle Atlas Ghassoul Clay is a magnesium-silicate clay valued for cosmetic oil and impurity adsorption in rinse-off masks. Traditional powders like Aker Fassi, Blue Nila, and Tabrima are used for aesthetic tinting and cultural hammam rituals.",
        ],
      },
      {
        id: "safety-limitations",
        heading: "Safety, Limitations and Quality Verification",
        paragraphs: [
          "Natural does not automatically mean risk-free. Concentrated essential oils such as Frankincense (Boswellia) must always be diluted within IFRA limits; multi-herbal blends like Tabrima require patch testing on sensitive skin; and traditional colourants like Blue Nila and Aker Fassi require batch INCI and heavy-metal verification rather than skin-bleaching or medical claims.",
          "Distinguishing traditional heritage from laboratory batch testing (COA, TDS, SDS, microbiological screening) protects both end consumers and international brand owners.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "Bienfaits des Produits de Beauté Marocains | Guide Cosmétique",
    seoDescription:
      "Guide complet des propriétés émollientes, nettoyantes, absorbantes et exfoliantes des ingrédients marocains, avec limites d'usage et sécurité.",
    eyebrow: "Science Cosmétique et Tradition",
    h1: "Comprendre les Bienfaits et Limites des Ingrédients Marocains",
    intro:
      "Un ingrédient naturel n'est ni universellement hypoallergénique ni un médicament. Ce guide distingue l'usage traditionnel des propriétés cosmétiques vérifiées.",
    blocks: [
      {
        id: "emollients",
        heading: "Propriétés Émollientes et Hydratation",
        paragraphs: [
          "Les huiles pressées à froid (Argan, Figue de Barbarie, Olive, Nigelle) agissent comme émollients cutanés et capillaires, réduisant la perte en eau lorsqu'elles sont appliquées sur peau humide.",
        ],
      },
      {
        id: "cleansing-exfoliation",
        heading: "Nettoyage Doux et Exfoliation Mécanique",
        paragraphs: [
          "Le Savon Noir Beldi nettoie sans sulfates agressifs, le gant Kessa exfolie mécaniquement après rinçage, et le Sidr nettoie les cheveux grâce à ses saponines végétales.",
        ],
      },
      {
        id: "safety-limitations",
        heading: "Sécurité, Limites et Vérification Qualité",
        paragraphs: [
          "L'huile essentielle d'encens doit être diluée (IFRA) ; le Nila bleu et l'Aker Fassi nécessitent des contrôles INCI et contaminants sans allégations médicales ou dépigmentantes.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "فوائد منتجات التجميل المغربية | دليل علمي وتقليدي متوازن",
    seoDescription:
      "دليل شامل لفوائد الزيوت والطين والمساحيق المغربية في الترطيب والتنظيف والتقشير، مع توضيح الحدود التنظيمية والسلامة.",
    eyebrow: "التركيبة التجميلية والتراث",
    h1: "فهم فوائد وحدود مكونات التجميل المغربية",
    intro:
      "المنتج الطبيعي لا يعني تلقائياً أنه خالٍ من التحسس أو بديل للعلاج الطبي. يوضح هذا الدليل الخصائص التجميلية الفعلية لكل فئة.",
    blocks: [
      {
        id: "emollients",
        heading: "الترطيب والتليين بالزيوت النباتية",
        paragraphs: [
          "تعمل زيوت الأركان وبذور التين الشوكي والزيتون وحبة البركة كمرطبات تجميلية تساعد على تنعيم البشرة والشعر وتقليل جفاف السطح.",
        ],
      },
      {
        id: "cleansing-exfoliation",
        heading: "التنظيف التقليدي والتقشير الميكانيكي",
        paragraphs: [
          "ينظف الصابون البلدي البشرة بلطف، ويقوم كيس الحمام بالتقشير الميكانيكي، بينما يوفر السدر والغاسول تنظيفاً نباتياً ومعدنياً لطيفاً.",
        ],
      },
      {
        id: "safety-limitations",
        heading: "السلامة والقيود التنظيمية",
        paragraphs: [
          "يجب تخفيف الزيوت العطرية كاللبان الذكر، والتحقق من فحوصات الملوثات للنيلة والعكر الفاسي دون نشر ادعاءات طبية أو تبييض.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Beneficios de los Ingredientes de Belleza Marroquíes | Guía Cosmética",
    seoDescription:
      "Guía rigurosa sobre propiedades emolientes, limpiadoras y exfoliantes de aceites, arcillas y polvos marroquíes y sus límites de seguridad.",
    eyebrow: "Ciencia Cosmética y Tradición",
    h1: "Beneficios y Límites de los Ingredientes Marroquíes",
    intro:
      "Lo natural no es automáticamente hipoalergénico ni medicinal. Diferenciamos el uso tradicional de las propiedades cosméticas verificadas.",
    blocks: [
      {
        id: "emollients",
        heading: "Emoliencia e Hidratación",
        paragraphs: [
          "Los aceites prensados en frío (Argán, Higo Chumbo, Oliva, Comino Negro) actúan como emolientes que suavizan piel y cabello.",
        ],
      },
      {
        id: "cleansing-exfoliation",
        heading: "Limpieza Tradicional y Exfoliación Mecánica",
        paragraphs: [
          "El Jabón Negro Beldi limpia sin sulfatos, el guante Kessa exfolia mecánicamente tras aclarar, y el Sidr aporta limpieza vegetal suave.",
        ],
      },
      {
        id: "safety-limitations",
        heading: "Seguridad y Verificación",
        paragraphs: [
          "El aceite esencial de incienso requiere dilución IFRA; Nila y Aker Fassi exigen control INCI y de contaminantes sin afirmaciones médicas.",
        ],
      },
    ],
  },
};
