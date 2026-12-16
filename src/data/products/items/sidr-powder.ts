import type { ProductRecord } from "../types";

export const SIDR_POWDER: ProductRecord = {
    id: "prod-09",
    slug: "sidr-powder",
    skuPrefix: "BPM-SDR",
    botanicalOrMaterialName: "Ziziphus Leaf Powder (Sidr)",
    primaryCategory: "hair-care",
    categories: ["hair-care", "traditional-beauty"],
    applications: ["hair-care", "body-care"],
    formatType: "powder",
    featured: true,
    hasAuthenticPhoto: true,
    images: ["/images/products/sidr-powder.webp"],
    packagingOptions: [
      "100g / 250g / 500g Moisture-Barrier Pouch or Jar",
      "1kg / 5kg / 25kg Bulk Bag",
    ],
    relatedSlugs: ["ghassoul-clay", "moroccan-argan-oil", "black-seed-oil"],
    relatedArticleSlugs: ["moroccan-botanical-hair-care-collection", "product-documentation-guide"],
    locales: {
      en: {
        name: "Sidr Powder",
        h1: "Natural Sidr Powder for Traditional Hair Care",
        seoTitle: "Sidr Powder | Botanical Hair Care Ingredient",
        seoDescription:
          "Finely milled Ziziphus leaf Sidr powder for traditional botanical hair washing, scalp pastes, and private-label hair-care collections.",
        shortDescription:
          "Finely milled Ziziphus leaf powder traditionally used to gently cleanse hair and scalp without stripping natural oils.",
        overview: [
          "Sidr Powder is produced by drying and finely milling the leaves of Ziziphus species (such as Ziziphus spina-christi or Ziziphus lotus, depending on verified harvest origin). Valued across North African and Middle Eastern hair-care traditions, Sidr leaves contain natural plant saponins that create a light, gentle lather when whisked with warm water.",
          "In B2B supply, we verify the exact Ziziphus species and geographical origin per batch rather than assuming all commercial Sidr powder is Moroccan-grown, and we provide fine mesh milling suitable for smooth hair-wash pastes.",
        ],
        originAndIdentity:
          "Dried and milled Ziziphus leaf powder; exact species and geographical harvest origin confirmed on batch documentation.",
        compositionAndGrade:
          "100% single-ingredient botanical leaf powder, free from synthetic surfactants, dyes, or fillers.",
        extractionOrPreparation:
          "Leaf harvesting, shade drying, stem separation, fine milling, and mesh sieving.",
        cosmeticApplications: [
          {
            title: "Botanical Hair-Wash Pastes",
            description:
              "Whisked with warm water into a conditioning herbal wash that gently cleanses hair without stripping colour or natural lipids.",
          },
          {
            title: "Scalp and Body Conditioning Masks",
            description:
              "Blended with Ghassoul Clay or Rose Water in rinse-off scalp and body care rituals.",
          },
        ],
        characteristicsAndBenefits: [
          "Natural leaf saponins provide mild cleansing without harsh synthetic detergents.",
          "Fine sieving helps prevent gritty residue during rinsing.",
          "Compatible with Argan Oil and Black Seed Oil in multi-step hair-care lines.",
        ],
        formatsAndPackaging: [
          "Retail and Private Label: 100 g, 250 g, and 500 g kraft stand-up pouches or jars.",
          "Bulk: 1 kg, 5 kg, and 25 kg lined bulk sacks.",
        ],
        qualityAndDocumentation: [
          "Botanical species and origin statement, INCI declaration, TDS, SDS, and microbiological COA.",
        ],
        wholesalePurchasing: [
          "Supplied from 5 kg bulk bags and retail-ready pouches in mixed hair-care orders.",
        ],
        privateLabelOptions: [
          "Custom pouches/jars with clear mixing and rinsing instructions.",
        ],
        usageAndPrecautions: [
          "For external rinse-off use only. Do not claim guaranteed hair growth, hair-loss reversal, or treatment of scalp diseases.",
          "Avoid inhaling fine dry powder during mixing; rinse hair thoroughly after application.",
        ],
        storageGuidelines:
          "Store in airtight, moisture-barrier containers in a cool, dry place.",
        specs: [
          { label: "Botanical Genus", value: "Ziziphus (species and origin verified per batch)" },
          { label: "Plant Part", value: "Dried Leaf" },
          { label: "Format", value: "Fine green botanical powder" },
          { label: "INCI", value: "Ziziphus Leaf Powder (batch specific)" },
        ],
        faqs: [
          {
            question: "Is all Sidr Powder Moroccan-grown?",
            answer:
              "Not always. While Ziziphus lotus grows in Morocco, commercial Sidr leaf powder may also be sourced from other regions. We confirm exact origin and species per batch.",
          },
        ],
        imageAlt: "Natural Sidr botanical leaf powder in bowl",
      },
      fr: {
        name: "Poudre de sidr",
        h1: "Poudre de Sidr Naturelle pour Soins Capillaires",
        seoTitle: "Poudre de Sidr | Ingrédient Capillaire Botanique",
        seoDescription:
          "Poudre fine de feuilles de Sidr (Ziziphus) pour lavage capillaire doux et soins du cuir chevelu. Origine vérifiée par lot et vente en gros.",
        shortDescription:
          "Poudre fine de feuilles de Ziziphus utilisée traditionnellement pour nettoyer les cheveux en douceur sans les décaper.",
        overview: [
          "La poudre de Sidr est obtenue par séchage et broyage fin des feuilles de Ziziphus. Naturellement riche en saponines végétales, elle forme une pâte lavante douce au contact de l'eau tiède.",
          "Nous vérifions l'espèce et l'origine géographique sur chaque lot plutôt que d'attribuer automatiquement une origine marocaine sans preuve.",
        ],
        originAndIdentity: "Feuilles séchées et moulues de Ziziphus ; espèce et origine confirmées par lot.",
        compositionAndGrade: "100 % poudre de feuilles botaniques sans tensioactifs synthétiques.",
        extractionOrPreparation: "Séchage, tri des tiges, broyage fin et tamisage.",
        cosmeticApplications: [
          { title: "Shampooings Végétaux en Pâte", description: "Nettoie les cheveux en douceur sans agresser la fibre." },
          { title: "Masques Cuir Chevelu", description: "Associée au Ghassoul ou à l'eau de rose." },
        ],
        characteristicsAndBenefits: [
          "Nettoyage doux grâce aux saponines naturelles.",
          "Tamisage fin facilitant le rinçage.",
        ],
        formatsAndPackaging: [
          "Marque blanche : sachets ou pots 100 g, 250 g et 500 g.",
          "Vrac : sacs 1 kg, 5 kg et 25 kg.",
        ],
        qualityAndDocumentation: ["Origine botanique, INCI, TDS, SDS et COA microbiologique."],
        wholesalePurchasing: ["Disponible dès 5 kg en vrac et en commandes mixtes."],
        privateLabelOptions: ["Sachets kraft personnalisés avec mode d'emploi détaillé."],
        usageAndPrecautions: ["Usage externe rincé uniquement. Ne pas revendiquer la repousse ou le traitement de l'alopécie."],
        storageGuidelines: "Conserver au sec dans un emballage hermétique.",
        specs: [
          { label: "Genre Botanique", value: "Ziziphus (espèce et origine par lot)" },
          { label: "Partie Utilisée", value: "Feuille séchée" },
          { label: "Aspect", value: "Poudre fine vert olive" },
        ],
        faqs: [
          {
            question: "Toute poudre de Sidr est-elle cultivée au Maroc ?",
            answer: "Non, l'origine varie selon les récoltes ; nous confirmons la provenance exacte sur chaque fiche de lot.",
          },
        ],
        imageAlt: "Poudre naturelle de feuilles de Sidr dans un bol",
      },
      ar: {
        name: "مسحوق السدر",
        h1: "مسحوق السدر الطبيعي للعناية التقليدية بالشعر",
        seoTitle: "مسحوق السدر | مكون نباتي للعناية بالشعر بالجملة",
        seoDescription:
          "مسحوق أوراق السدر المطحون ناعماً لغسل الشعر وتنظيف فروة الرأس بلطف، مع توثيق المنشأ والنوع النباتي لكل دفعة.",
        shortDescription:
          "مسحوق أوراق السدر المطحون ناعماً والمستخدم تقليدياً لتنظيف الشعر وفروة الرأس بلطف دون تجريدهما من الزيوت.",
        overview: [
          "يُحضر مسحوق السدر من تجفيف وطحن أوراق أشجار السدر (جنس Ziziphus). وتحتوي أوراق السدر طبيعياً على الصابونين النباتي الذي يمنح تنظيفاً لطيفاً عند خلطه بالماء الدافئ.",
          "نحرص على التحقق من النوع النباتي والمنشأ الجغرافي لكل دفعة بدلاً من افتراض المنشأ تلقائياً، مع طحن دقيق يسهل شطفه من الشعر.",
        ],
        originAndIdentity: "أوراق سدر مجففة ومطحونة مع توثيق المنشأ والنوع لكل دفعة.",
        compositionAndGrade: "مسحوق أوراق نباتي 100% خالٍ من الكبريتات والملونات.",
        extractionOrPreparation: "تجفيف في الظل وفصل الأعواد ثم طحن ناعم ونخل.",
        cosmeticApplications: [
          { title: "غسول الشعر العشبي", description: "ينظف الشعر بلطف ويتركه سهل التصفيف." },
          { title: "أقنعة فروة الرأس", description: "يُخلط مع الغاسول أو ماء الورد للعناية بالفروة." },
        ],
        characteristicsAndBenefits: [
          "تنظيف لطيف بفضل الصابونين الطبيعي في الأوراق.",
          "نخل ناعم يسهل الشطف دون تكتل.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: أكياس أو عبوات 100 و250 و500 جم.",
          "الجملة: أكياس 1 و5 و25 كجم.",
        ],
        qualityAndDocumentation: ["بيان المنشأ، INCI، TDS، SDS وشهادة COA الميكروبيولوجية."],
        wholesalePurchasing: ["متاح من 5 كجم بالجملة وضمن طلبات العناية بالشعر المختلطة."],
        privateLabelOptions: ["أكياس كرافت مخصصة مع تعليمات الخلط والشطف."],
        usageAndPrecautions: ["للاستعمال الخارجي مع الشطف فقط، دون ادعاءات إنبات الشعر أو علاج تساقطه."],
        storageGuidelines: "يُحفظ في عبوة جافة ومحكمة الإغلاق.",
        specs: [
          { label: "الجنس النباتي", value: "Ziziphus (موثق حسب الدفعة)" },
          { label: "الجزء المستخدم", value: "الأوراق المجففة" },
          { label: "المظهر", value: "مسحوق ناعم أخضر زيتوني" },
        ],
        faqs: [
          {
            question: "هل كل مسحوق سدر يكون منشؤه المغرب؟",
            answer: "لا، يختلف المنشأ حسب الموسم والمصدر، ونحن نوثق المنشأ الفعلي لكل دفعة.",
          },
        ],
        imageAlt: "مسحوق أوراق السدر الطبيعي للعناية بالشعر",
      },
      es: {
        name: "Polvo de sidr",
        h1: "Polvo Natural de Sidr para Cuidado Capilar Tradicional",
        seoTitle: "Polvo de Sidr | Ingrediente Botánico Capilar",
        seoDescription:
          "Polvo fino de hojas de Sidr (Ziziphus) para lavado capilar suave y cuidado del cuero cabelludo. Origen verificado por lote.",
        shortDescription:
          "Polvo fino de hojas de Ziziphus empleado tradicionalmente para limpiar cabello y cuero cabelludo con suavidad.",
        overview: [
          "El polvo de Sidr se obtiene moliendo hojas secas de Ziziphus. Sus saponinas vegetales naturales ofrecen una limpieza suave al mezclarse con agua tibia, verificando origen y especie en cada lote.",
        ],
        originAndIdentity: "Hojas secas y molidas de Ziziphus con origen confirmado por lote.",
        compositionAndGrade: "100 % polvo vegetal de hoja sin tensioactivos sintéticos.",
        extractionOrPreparation: "Secado, limpieza, molienda fina y tamizado.",
        cosmeticApplications: [
          { title: "Pasta Lavante Capilar", description: "Limpia el cabello sin resecar." },
        ],
        characteristicsAndBenefits: [
          "Limpieza suave mediante saponinas vegetales naturales.",
          "Tamizado fino para facilitar el aclarado.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: bolsas o tarros de 100 g, 250 g y 500 g.",
          "Granel: sacos de 1 kg, 5 kg y 25 kg.",
        ],
        qualityAndDocumentation: ["Origen botánico, INCI, TDS, SDS y COA microbiológico."],
        wholesalePurchasing: ["Disponible desde 5 kg a granel."],
        privateLabelOptions: ["Bolsas kraft personalizadas con instrucciones de mezcla."],
        usageAndPrecautions: ["Solo uso externo aclarado. No atribuir crecimiento capilar garantizado ni tratamiento médico."],
        storageGuidelines: "Guardar en lugar seco y hermético.",
        specs: [
          { label: "Género Botánico", value: "Ziziphus (especie y origen por lote)" },
          { label: "Parte", value: "Hoja seca" },
          { label: "Aspecto", value: "Polvo fino verde oliva" },
        ],
        faqs: [
          {
            question: "¿Todo el polvo de Sidr procede de Marruecos?",
            answer: "No necesariamente; confirmamos el origen exacto en la ficha de cada lote.",
          },
        ],
        imageAlt: "Polvo natural de hojas de Sidr",
      },
    },
};
