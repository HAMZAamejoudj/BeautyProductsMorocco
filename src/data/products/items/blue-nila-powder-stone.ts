import type { ProductRecord } from "../types";

export const BLUE_NILA_POWDER_STONE: ProductRecord = {
    id: "prod-04",
    slug: "blue-nila-powder-stone",
    skuPrefix: "BPM-NIL",
    botanicalOrMaterialName: "Moroccan Blue Nila (Powder and Stone)",
    primaryCategory: "traditional-beauty",
    categories: ["traditional-beauty", "hammam-body-care", "facial-care"],
    applications: ["hammam", "body-care", "traditional-colour-cosmetics"],
    formatType: "powder",
    featured: true,
    hasAuthenticPhoto: true,
    images: [
      "/images/products/blue-nila-powder.webp",
      "/images/products/blue-nila.webp",
    ],
    packagingOptions: [
      "50g / 100g / 250g Kraft Pouch or Jar",
      "1kg / 5kg / 25kg Bulk Bag",
    ],
    relatedSlugs: ["aker-fassi-powder", "moroccan-tabrima-powder", "ghassoul-clay"],
    relatedArticleSlugs: ["understanding-blue-nila-powder-and-stone", "product-documentation-guide"],
    locales: {
      en: {
        name: "Blue Nila Powder and Stone",
        h1: "Moroccan Blue Nila — Powder and Stone Formats",
        seoTitle: "Moroccan Blue Nila Powder and Stone | Product Format Guide",
        seoDescription:
          "Compare Moroccan Blue Nila Powder and Blue Nila Stone formats for B2B beauty collections. Transparent format specs, handling, and contaminant testing requests.",
        shortDescription:
          "Traditional Saharan blue cosmetic pigment offered in fine milled powder and solid stone formats for hammam and mask formulations.",
        overview: [
          "Moroccan Blue Nila is a traditional blue cosmetic preparation associated with Saharan and southern Moroccan beauty rituals, commonly blended into body masks, hammam pastes, and clay preparations. In international B2B trade, buyers choose between two physical formats: ready-to-blend Blue Nila Powder and solid Blue Nila Stone.",
          "Because commercial Nila products in Morocco vary in composition (ranging from traditional mineral-botanical preparations to pigment blends), responsible sourcing requires requesting batch-specific ingredient declarations and contaminant testing rather than assuming a single universal botanical identity.",
        ],
        originAndIdentity:
          "Traditional Moroccan Blue Nila supplied in milled powder and solid stone formats; composition and pigment identity confirmed per batch specification.",
        compositionAndGrade:
          "Supplied with batch-level ingredient declaration. We do not automatically label Nila as pure Indigofera tinctoria or a single mineral without product-specific analytical confirmation.",
        extractionOrPreparation:
          "Powder format is finely milled and sieved for immediate dispersion; stone format is compressed solid blocks requiring grinding or dissolution in warm water before use.",
        cosmeticApplications: [
          {
            title: "Hammam Body Masks and Pastes",
            description:
              "Blended in small proportions with Ghassoul Clay, Rose Water, or Black Soap in traditional spa body treatments.",
          },
          {
            title: "Formulated Rinse-Off Masks",
            description:
              "Incorporated into wash-off body and facial mask bases where bright blue traditional aesthetics are desired.",
          },
        ],
        characteristicsAndBenefits: [
          "Two distinct physical formats (Powder and Stone) supporting both direct formulation and traditional retail presentation.",
          "High pigment intensity requiring only small usage levels in mask bases.",
          "Transparent documentation support for heavy-metal and colourant compliance screening.",
        ],
        formatsAndPackaging: [
          "Powder Format: 100 g, 250 g retail jars/pouches; 1 kg, 5 kg, and 25 kg lined bulk bags.",
          "Stone Format: 50 g, 100 g, and 250 g solid pieces in moisture-protected pouches or bulk cartons.",
        ],
        qualityAndDocumentation: [
          "Ingredient declaration, Technical Data Sheet (TDS), Safety Data Sheet (SDS), and batch contaminant / heavy-metal testing requests available for export compliance.",
        ],
        wholesalePurchasing: [
          "Available in 1 kg bulk trial packs up to commercial wholesale quantities for both Powder and Stone formats.",
        ],
        privateLabelOptions: [
          "Custom jars, kraft stand-up pouches, and bilingual/multilingual usage instructions.",
        ],
        usageAndPrecautions: [
          "For external rinse-off cosmetic use only. Do not publish unsupported medical, melasma-treatment, or skin-bleaching claims.",
          "Verify colourant regulatory status in your destination market (EU/UK/US/GCC) before retail launch.",
        ],
        storageGuidelines:
          "Store in dry, airtight containers away from humidity to prevent caking or staining.",
        specs: [
          { label: "Formats Available", value: "Fine Powder and Solid Stone" },
          { label: "Appearance", value: "Vibrant cobalt-to-indigo blue" },
          { label: "Solubility / Dispersion", value: "Dispersible in water, clays, and soap bases" },
          { label: "Documentation", value: "Ingredient declaration, TDS, SDS, batch testing on request" },
        ],
        faqs: [
          {
            question: "Should I choose Blue Nila Powder or Blue Nila Stone?",
            answer:
              "Choose Powder for rapid dispersion in spa masks, body scrubs, and cosmetic manufacturing. Choose Stone for traditional souk-style retail presentation or long-term dry storage where customers crush small pieces as needed.",
          },
          {
            question: "Is Blue Nila always pure Indigofera tinctoria?",
            answer:
              "Not necessarily. Traditional Nila preparations vary across suppliers. Always rely on the batch ingredient declaration and safety testing rather than assuming a single botanical source.",
          },
        ],
        formatOptions: [
          {
            id: "powder",
            name: "Blue Nila Powder",
            image: "/images/products/blue-nila-powder.webp",
            presentation: "Finely milled, uniform loose blue powder ready for direct blending.",
            appearance: "Vivid matte blue fine particulate powder.",
            handling: "Measure directly by weight; disperses quickly into clays, hydrosols, or soap pastes without pre-grinding.",
            intendedUse: "Spa hammam masks, formulated rinse-off body care, and commercial cosmetic batching.",
            packaging: "Moisture-barrier kraft pouches (100g–1kg), PET/glass jars, or 5kg–25kg lined bulk sacks.",
            documentation: "Ingredient declaration, TDS, SDS, and batch contaminant testing on request.",
          },
          {
            id: "stone",
            name: "Blue Nila Stone",
            image: "/images/products/blue-nila.webp",
            presentation: "Traditional solid compressed blue blocks / irregular stone pieces.",
            appearance: "Dense, chalky-matte solid blue chunks.",
            handling: "Requires crushing or dissolving a small fragment in warm water or rose water prior to mixing.",
            intendedUse: "Traditional retail packs, apothecary-style gifts, and artisanal hammam preparation.",
            packaging: "Sealed inner pouches, rigid boxes, or 1kg–10kg bulk cartons with cushioning.",
            documentation: "Ingredient declaration, TDS, SDS, and batch contaminant testing on request.",
          },
        ],
        imageAlt: "Moroccan Blue Nila Powder in bowl for traditional cosmetic use",
      },
      fr: {
        name: "Poudre et pierre de Nila bleu",
        h1: "Nila Bleu Marocain — Formats Poudre et Pierre",
        seoTitle: "Poudre et Pierre de Nila Bleu Marocain | Guide des Formats",
        seoDescription:
          "Comparez les formats Poudre et Pierre de Nila bleu marocain pour collections B2B. Spécifications, manipulation et analyses de conformité.",
        shortDescription:
          "Préparation bleue traditionnelle du sud marocain proposée en poudre fine et en pierre solide pour soins du hammam.",
        overview: [
          "Le Nila bleu marocain est un ingrédient traditionnel utilisé dans les rituels du hammam et les masques corporels rincés. Nous proposons deux formats distincts : la poudre fine prête à mélanger et la pierre solide traditionnelle.",
          "La composition des produits commercialisés sous le nom de Nila pouvant varier, nous privilégions la transparence via la déclaration d'ingrédients par lot et les analyses de contaminants sur demande.",
        ],
        originAndIdentity: "Nila bleu marocain en poudre moulue et en pierre solide ; composition précisée par fiche de lot.",
        compositionAndGrade: "Déclaration d'ingrédients fournie par lot, sans assimilation automatique à une seule espèce botanique sans analyse.",
        extractionOrPreparation: "Format poudre tamisé pour dispersion directe ; format pierre comprimée à broyer ou dissoudre.",
        cosmeticApplications: [
          { title: "Masques Corporels Hammam", description: "Mélangé en faible proportion au Ghassoul ou à l'eau de rose." },
        ],
        characteristicsAndBenefits: [
          "Double format Poudre et Pierre adapté à la formulation comme à la vente traditionnelle.",
          "Documentation et tests de métaux lourds disponibles sur demande.",
        ],
        formatsAndPackaging: [
          "Poudre : pots/sachets 100 g–250 g ; sacs vrac 1 kg–25 kg.",
          "Pierre : morceaux 50 g–250 g en sachets hermétiques ou cartons vrac.",
        ],
        qualityAndDocumentation: ["Déclaration INCI, TDS, SDS et analyses de contaminants sur demande."],
        wholesalePurchasing: ["Commandes dès 1 kg en vrac pour les deux formats."],
        privateLabelOptions: ["Pots et sachets kraft personnalisés avec consignes d'utilisation conformes."],
        usageAndPrecautions: ["Usage externe rincé uniquement. Ne pas revendiquer de dépigmentation médicale ni de blanchiment."],
        storageGuidelines: "Conserver au sec dans un contenant hermétique.",
        specs: [
          { label: "Formats", value: "Poudre fine et Pierre solide" },
          { label: "Aspect", value: "Bleu cobalt à indigo" },
          { label: "Usage", value: "Masques rincés et rituels hammam" },
        ],
        faqs: [
          {
            question: "Choisir la poudre ou la pierre de Nila ?",
            answer: "La poudre convient aux formulations directes en spa et cosmétique ; la pierre répond à la demande traditionnelle en morceaux.",
          },
        ],
        formatOptions: [
          {
            id: "powder",
            name: "Poudre de Nila Bleu",
            image: "/images/products/blue-nila-powder.webp",
            presentation: "Poudre bleue fine et homogène prête à disperser.",
            appearance: "Poudre mate bleu vif.",
            handling: "Dosage direct au poids dans l'argile ou le savon noir.",
            intendedUse: "Masques rincés, gommages et fabrication cosmétique.",
            packaging: "Sachets kraft barrière, pots ou sacs vrac 5–25 kg.",
            documentation: "Déclaration d'ingrédients, TDS, SDS sur demande.",
          },
          {
            id: "stone",
            name: "Pierre de Nila Bleu",
            image: "/images/products/blue-nila.webp",
            presentation: "Morceaux solides traditionnels à broyer avant usage.",
            appearance: "Blocs denses bleu mat.",
            handling: "À écraser ou dissoudre dans l'eau tiède ou l'eau de rose.",
            intendedUse: "Vente traditionnelle et coffrets apothicaires.",
            packaging: "Sachets scellés ou boîtes rigides.",
            documentation: "Déclaration d'ingrédients, TDS, SDS sur demande.",
          },
        ],
        imageAlt: "Poudre de Nila bleu marocain dans un bol",
      },
      ar: {
        name: "مسحوق وحجر النيلة الزرقاء",
        h1: "النيلة الزرقاء المغربية — صيغة المسحوق والحجر",
        seoTitle: "مسحوق وحجر النيلة الزرقاء المغربية | دليل الصيغ والتوريد",
        seoDescription:
          "مقارنة بين مسحوق وحجر النيلة الزرقاء المغربية للتوريد بالجملة والعلامة الخاصة مع شفافية المكونات والفحوصات.",
        shortDescription:
          "النيلة الزرقاء المغربية التقليدية متوفرة بصيغتي المسحوق الناعم والحجر الصلب لأقنعة الجسم والحمام.",
        overview: [
          "تُعد النيلة الزرقاء من المستحضرات التراثية المرتبطة بطقوس العناية الصحراوية والحمام المغربي. نوفرها بصيغتين عمليتين: مسحوق النيلة الناعم الجاهز للمزج، وحجر النيلة الصلب التقليدي.",
          "نظراً لاختلاف تركيبات النيلة المتداولة تجارياً، نوفر بيان المكونات المعتمد لكل دفعة مع إمكانية طلب فحوصات الملوثات والمعادن الثقيلة لضمان الامتثال التنظيمي.",
        ],
        originAndIdentity: "نيلة زرقاء مغربية بصيغتي المسحوق والحجر مع توثيق التركيبة لكل دفعة.",
        compositionAndGrade: "تُرفق بقائمة المكونات المعتمدة للدفعة دون افتراض هوية نباتية واحدة غير موثقة.",
        extractionOrPreparation: "مسحوق منخول جاهز للخلط، أو قطع حجرية مضغوطة تُطحن أو تُذاب بالماء الدافئ.",
        cosmeticApplications: [
          { title: "أقنعة الحمام والجسم", description: "تُخلط بنسب صغيرة مع الغاسول أو ماء الورد أو الصابون البلدي." },
        ],
        characteristicsAndBenefits: [
          "صيغتان متكاملتان (مسحوق وحجر) لتناسب التصنيع والبيع التقليدي.",
          "دعم وثائقي لفحوصات السلامة والملوثات عند الطلب.",
        ],
        formatsAndPackaging: [
          "المسحوق: عبوات 100–250 جم وأكياس جملة 1–25 كجم.",
          "الحجر: قطع 50–250 جم في عبوات محمية من الرطوبة.",
        ],
        qualityAndDocumentation: ["بيان المكونات، TDS، SDS وفحوصات الملوثات عند الطلب."],
        wholesalePurchasing: ["متوفرة بالجملة ابتداءً من 1 كجم لكلتا الصيغتين."],
        privateLabelOptions: ["أكياس كرافت وعبوات مخصصة مع إرشادات استخدام نظامية."],
        usageAndPrecautions: ["للاستعمال الخارجي الذي يُشطف بالماء فقط، دون ادعاءات تبييض أو علاج طبي."],
        storageGuidelines: "تُحفظ في مكان جاف وعبوة محكمة بعيداً عن الرطوبة.",
        specs: [
          { label: "الصيغ المتوفرة", value: "مسحوق ناعم وحجر صلب" },
          { label: "المظهر", value: "أزرق نيلي واضح" },
          { label: "الاستخدام", value: "أقنعة الجسم والحمام المغربي" },
        ],
        faqs: [
          {
            question: "أيهما أنسب: مسحوق النيلة أم حجر النيلة؟",
            answer: "المسحوق أسرع في المزج داخل المنتجعات والمصانع، بينما يناسب الحجر العرض التراثي والتخزين الجاف الطويل.",
          },
        ],
        formatOptions: [
          {
            id: "powder",
            name: "مسحوق النيلة الزرقاء",
            image: "/images/products/blue-nila-powder.webp",
            presentation: "مسحوق أزرق ناعم متجانس جاهز للمزج المباشر.",
            appearance: "مسحوق ناعم أزرق زاهٍ.",
            handling: "يُوزن مباشرة ويُخلط مع الطين أو الصابون دون طحن مسبق.",
            intendedUse: "أقنعة الحمام والتركيبات التجميلية.",
            packaging: "أكياس كرافت أو عبوات أو أكياس جملة 5–25 كجم.",
            documentation: "بيان المكونات وTDS وSDS عند الطلب.",
          },
          {
            id: "stone",
            name: "حجر النيلة الزرقاء",
            image: "/images/products/blue-nila.webp",
            presentation: "قطع حجرية صلبة تقليدية تُذاب قبل الاستخدام.",
            appearance: "قطع صلبة بلون أزرق غير لامع.",
            handling: "يُطحن جزء صغير أو يُذاب في ماء دافئ أو ماء ورد قبل المزج.",
            intendedUse: "البيع التراثي ومجموعات الهدايا.",
            packaging: "عبوات محكمة أو علب كرتونية مبطنة.",
            documentation: "بيان المكونات وTDS وSDS عند الطلب.",
          },
        ],
        imageAlt: "مسحوق النيلة الزرقاء المغربية في وعاء",
      },
      es: {
        name: "Polvo y piedra de Nila azul",
        h1: "Nila Azul Marroquí — Formatos en Polvo y Piedra",
        seoTitle: "Nila Azul Marroquí en Polvo y Piedra | Guía de Formatos",
        seoDescription:
          "Compare Nila Azul marroquí en polvo y en piedra para colecciones B2B. Especificaciones claras y documentación de conformidad.",
        shortDescription:
          "Preparación azul tradicional del sur de Marruecos disponible en polvo fino y piedra sólida para mascarillas y hammam.",
        overview: [
          "La Nila Azul marroquí se emplea tradicionalmente en mascarillas corporales y rituales de hammam. Ofrecemos dos formatos: polvo fino listo para formular y piedra sólida tradicional.",
        ],
        originAndIdentity: "Nila Azul marroquí en polvo y piedra con composición confirmada por lote.",
        compositionAndGrade: "Declaración de ingredientes por lote disponible bajo solicitud.",
        extractionOrPreparation: "Polvo tamizado para dispersión directa; piedra prensada para triturar o disolver.",
        cosmeticApplications: [
          { title: "Mascarillas de Hammam", description: "Mezclada en pequeñas proporciones con arcilla Ghassoul o agua de rosa." },
        ],
        characteristicsAndBenefits: [
          "Dos formatos diferenciados según uso en spa o venta tradicional.",
          "Soporte documental para pruebas de contaminantes.",
        ],
        formatsAndPackaging: [
          "Polvo: envases de 100 g–250 g y sacos de 1 kg–25 kg.",
          "Piedra: piezas de 50 g–250 g en bolsas selladas.",
        ],
        qualityAndDocumentation: ["Declaración de ingredientes, TDS, SDS y análisis bajo pedido."],
        wholesalePurchasing: ["Disponible desde 1 kg en ambos formatos."],
        privateLabelOptions: ["Tarros y bolsas kraft con etiquetado conforme."],
        usageAndPrecautions: ["Solo uso externo aclarado. Evitar afirmaciones médicas o blanqueadoras no respaldadas."],
        storageGuidelines: "Guardar en envase seco y hermético.",
        specs: [
          { label: "Formatos", value: "Polvo fino y Piedra sólida" },
          { label: "Aspecto", value: "Azul cobalto a índigo" },
          { label: "Uso", value: "Mascarillas aclaradas y hammam" },
        ],
        faqs: [
          {
            question: "¿Polvo o piedra de Nila?",
            answer: "El polvo facilita la mezcla en spa y fabricación; la piedra destaca en presentaciones tradicionales.",
          },
        ],
        formatOptions: [
          {
            id: "powder",
            name: "Nila Azul en Polvo",
            image: "/images/products/blue-nila-powder.webp",
            presentation: "Polvo fino azul listo para dispersar.",
            appearance: "Polvo mate azul intenso.",
            handling: "Dosificación directa por peso en arcillas o jabón negro.",
            intendedUse: "Mascarillas corporales y formulación.",
            packaging: "Bolsas kraft, tarros o sacos de 5–25 kg.",
            documentation: "Declaración de ingredientes, TDS y SDS bajo pedido.",
          },
          {
            id: "stone",
            name: "Nila Azul en Piedra",
            image: "/images/products/blue-nila.webp",
            presentation: "Bloques sólidos tradicionales.",
            appearance: "Piezas compactas azul mate.",
            handling: "Triturar o disolver en agua tibia antes de mezclar.",
            intendedUse: "Venta tradicional y sets de regalo.",
            packaging: "Bolsas selladas o cajas rígidas.",
            documentation: "Declaración de ingredientes, TDS y SDS bajo pedido.",
          },
        ],
        imageAlt: "Polvo de Nila azul marroquí en cuenco",
      },
    },
};
