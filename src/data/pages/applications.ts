import type { AppLocale } from "@/i18n/routing";
import type { EditorialPageData } from "./types";

export const APPLICATIONS_DATA: Record<AppLocale, EditorialPageData> = {
  en: {
    seoTitle: "Moroccan Beauty Applications | Face, Hair, Body and Hammam Guide",
    seoDescription:
      "Match 16 Moroccan beauty products to their proper cosmetic applications: Facial Care, Hair Care, Body Care, Hammam Rituals, and Traditional Colour Cosmetics.",
    eyebrow: "Application-Led Discovery",
    h1: "Moroccan Beauty Applications and Formulation Roles",
    intro:
      "Selecting Moroccan ingredients by cosmetic application prevents mismatched grades—such as using roasted culinary oil in facial serums or applying abrasive body mitts to facial skin. Below is a structured guide across five core beauty applications.",
    blocks: [
      {
        id: "facial-care",
        heading: "1. Facial Care",
        paragraphs: [
          "Facial routines require non-irritating, fast-absorbing emollients, gentle aqueous floral mists, and finely milled clays. Unroasted Moroccan Argan Oil provides daily emollient conditioning, while pure Opuntia ficus-indica Prickly Pear Seed Oil serves as a lighter concentrated facial serum.",
          "Moroccan Rose Water (cosmetic grade) functions as a pre-oil facial mist or clay activator, while Argan Oil Lip Balm offers a finished anhydrous lip-conditioning SKU. When using Ghassoul Clay on the face, rinse while still slightly damp to avoid over-drying.",
        ],
        bullets: [
          "Core SKUs: Moroccan Argan Oil, Prickly Pear Seed Oil, Moroccan Rose Water, Ghassoul Clay, Argan Oil Lip Balm, diluted Frankincense Essential Oil.",
          "Precaution: Never substitute culinary roasted argan oil or undiluted essential oils in facial leave-on routines.",
        ],
      },
      {
        id: "hair-care",
        heading: "2. Hair Care",
        paragraphs: [
          "Moroccan hair care pairs gentle botanical cleansing with lipid conditioning. Sidr Powder (Ziziphus leaf) provides natural plant saponins for non-stripping scalp and hair washes, while Ghassoul Clay absorbs excess sebum without synthetic sulfates.",
          "For pre-wash scalp blends and strand conditioning, buyers combine Moroccan Argan Oil, Moroccan Olive Oil, and cold-pressed Black Seed Oil (Nigella sativa).",
        ],
        bullets: [
          "Core SKUs: Sidr Powder, Ghassoul Clay, Moroccan Argan Oil, Black Seed Oil, Moroccan Olive Oil.",
          "Precaution: Avoid making medical hair-regrowth or alopecia-treatment claims on cosmetic packaging.",
        ],
      },
      {
        id: "body-care",
        heading: "3. Body Care",
        paragraphs: [
          "Body-care collections balance cleansing, moisturizing, and post-grooming comfort. Moroccan Olive Oil and Argan Oil serve as rich massage and body-oil bases, while Cyperus Rotundus Oil is positioned as a soothing post-grooming body oil (with clear classification between macerated and essential oil formats).",
        ],
        bullets: [
          "Core SKUs: Moroccan Argan Oil, Moroccan Olive Oil, Cyperus Rotundus Oil, Black Seed Oil, Moroccan Black Soap.",
          "Precaution: Patch test aromatic or multi-botanical body oils prior to full-body use.",
        ],
      },
      {
        id: "hammam",
        heading: "4. Traditional Hammam Ritual",
        paragraphs: [
          "The Moroccan hammam is a sequential protocol—not a single mixed paste. First, warm steam and Moroccan Black Soap (Savon Beldi) soften surface skin; second, the Black Soap is rinsed off completely before mechanical exfoliation with the woven Kessa Glove; third, Ghassoul Clay or Tabrima Powder is applied as a rinse-off body mask.",
        ],
        bullets: [
          "Core SKUs: Moroccan Black Soap, Moroccan Kessa Glove, Ghassoul Clay, Moroccan Tabrima Powder, Blue Nila Powder.",
          "Precaution: Never use the Kessa Glove on the face or on broken/sunburned skin.",
        ],
      },
      {
        id: "traditional-colour-cosmetics",
        heading: "5. Traditional Colour Cosmetics",
        paragraphs: [
          "Heritage colour preparations—Aker Fassi Powder, Blue Nila Powder and Stone, and Moroccan Saffron Threads—require strict regulatory verification before commercial launch. Confirm batch INCI colourant listings and heavy-metal screening for your destination market, especially for lip or leave-on cheek applications.",
        ],
        bullets: [
          "Core SKUs: Aker Fassi Powder, Blue Nila Powder and Stone, Moroccan Saffron Threads.",
          "Precaution: Do not market Blue Nila as a medical melasma treatment or skin-bleaching agent.",
        ],
      },
    ],
  },
  fr: {
    seoTitle: "Applications Beauté Marocaine | Visage, Cheveux, Corps et Hammam",
    seoDescription:
      "Associez nos 16 produits marocains à leurs applications cosmétiques : Soin Visage, Cheveux, Corps, Hammam et Couleur Traditionnelle.",
    eyebrow: "Découverte par Application",
    h1: "Applications Beauté Marocaine et Rôles en Formulation",
    intro:
      "Sélectionner les ingrédients par application cosmétique évite les erreurs de grade. Voici notre guide structuré sur cinq axes d'utilisation.",
    blocks: [
      {
        id: "facial-care",
        heading: "1. Soin du Visage",
        paragraphs: [
          "L'huile d'argan non torréfiée, l'huile pure de pépins de figue de Barbarie, l'eau de rose cosmétique, le ghassoul et le baume à lèvres à l'argan répondent aux besoins quotidiens du visage.",
        ],
        bullets: ["Précaution : ne jamais utiliser d'huile alimentaire torréfiée ni d'huile essentielle pure sur le visage."],
      },
      {
        id: "hair-care",
        heading: "2. Soin des Cheveux",
        paragraphs: [
          "La poudre de Sidr et le Ghassoul assurent un lavage végétal doux, complété par les huiles d'Argan, d'Olive et de Nigelle.",
        ],
        bullets: ["Précaution : éviter toute allégation médicale de repousse."],
      },
      {
        id: "body-care",
        heading: "3. Soin du Corps",
        paragraphs: [
          "Les huiles d'Olive, d'Argan et de Souchet Rond structurent les huiles de massage et soins après-épilation.",
        ],
      },
      {
        id: "hammam",
        heading: "4. Rituel Hammam",
        paragraphs: [
          "Le Savon Noir Beldi prépare la peau, puis est rincé avant le gommage au gant Kessa, suivi d'un enveloppement au Ghassoul ou à la Tabrima.",
        ],
      },
      {
        id: "traditional-colour-cosmetics",
        heading: "5. Cosmétique Couleur Traditionnelle",
        paragraphs: [
          "L'Aker Fassi, le Nila Bleu et le Safran exigent une vérification INCI et de conformité des colorants avant mise sur le marché.",
        ],
      },
    ],
  },
  ar: {
    seoTitle: "تطبيقات التجميل المغربي | الوجه والشعر والجسم والحمام",
    seoDescription:
      "دليل مطابقة 16 منتجاً مغربياً مع تطبيقاتها التجميلية الصحيحة: الوجه، الشعر، الجسم، الحمام المغربي والألوان التقليدية.",
    eyebrow: "الاستكشاف حسب التطبيق",
    h1: "تطبيقات التجميل المغربي والأدوار التصنيعية",
    intro:
      "يساعد اختيار المكونات وفق التطبيق التجميلي الفعلي على تفادي أخطاء الدرجة والاستخدام، مثل خلط الزيت الغذائي بالزيوت الوجهية.",
    blocks: [
      {
        id: "facial-care",
        heading: "1. العناية بالوجه",
        paragraphs: [
          "يعتمد روتين الوجه على زيت الأركان غير المحمص وزيت بذور التين الشوكي النقي وماء الورد التجميلي والغاسول ومرطب الشفاه بزيت الأركان.",
        ],
      },
      {
        id: "hair-care",
        heading: "2. العناية بالشعر",
        paragraphs: [
          "يجمع بين التنظيف النباتي بمسحوق السدر والغاسول، والترطيب بزيوت الأركان وحبة البركة والزيتون.",
        ],
      },
      {
        id: "body-care",
        heading: "3. العناية بالجسم",
        paragraphs: [
          "يضم زيت الزيتون والأركان وزيت السعد لزيوت التدليك والعناية بعد إزالة الشعر.",
        ],
      },
      {
        id: "hammam",
        heading: "4. طقس الحمام المغربي",
        paragraphs: [
          "يتبع تسلسلاً واضحاً: الصابون البلدي ثم الشطف، فالتقشير بكيس الحمام، ثم قناع الغاسول أو التبريمة.",
        ],
      },
      {
        id: "traditional-colour-cosmetics",
        heading: "5. مستحضرات الألوان التقليدية",
        paragraphs: [
          "تتطلب النيلة الزرقاء والعكر الفاسي والزعفران التحقق من قائمة INCI واعتماد الصبغات في السوق المستهدف.",
        ],
      },
    ],
  },
  es: {
    seoTitle: "Aplicaciones de Belleza Marroquí | Rostro, Cabello, Cuerpo y Hammam",
    seoDescription:
      "Asocie nuestros 16 productos marroquíes a sus aplicaciones cosméticas: Facial, Capilar, Corporal, Hammam y Color Tradicional.",
    eyebrow: "Búsqueda por Aplicación",
    h1: "Aplicaciones Cosméticas y Roles de Formulación",
    intro:
      "Elegir los ingredientes por su aplicación real evita errores de grado. Guía estructurada en cinco áreas.",
    blocks: [
      {
        id: "facial-care",
        heading: "1. Cuidado Facial",
        paragraphs: [
          "Argán sin tostar, semilla de higo chumbo, agua de rosa cosmética, Ghassoul y bálsamo labial de argán.",
        ],
      },
      {
        id: "hair-care",
        heading: "2. Cuidado Capilar",
        paragraphs: [
          "Polvo de Sidr y arcilla Ghassoul para lavado suave, junto con aceites de Argán, Oliva y Comino Negro.",
        ],
      },
      {
        id: "body-care",
        heading: "3. Cuidado Corporal",
        paragraphs: [
          "Aceites de Oliva, Argán y Cyperus rotundus para masaje y cuidado corporal.",
        ],
      },
      {
        id: "hammam",
        heading: "4. Ritual de Hammam",
        paragraphs: [
          "Jabón Negro Beldi, aclarado, exfoliación con guante Kessa y mascarilla de Ghassoul o Tabrima.",
        ],
      },
      {
        id: "traditional-colour-cosmetics",
        heading: "5. Coloración Tradicional",
        paragraphs: [
          "Aker Fassi, Nila Azul y Azafrán requieren verificación INCI y normativa de colorantes.",
        ],
      },
    ],
  },
};
