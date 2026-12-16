import type { ProductRecord } from "../types";

export const AKER_FASSI_POWDER: ProductRecord = {
    id: "prod-05",
    slug: "aker-fassi-powder",
    skuPrefix: "BPM-AKF",
    botanicalOrMaterialName: "Traditional Moroccan Aker Fassi Powder",
    primaryCategory: "traditional-beauty",
    categories: ["traditional-beauty", "facial-care", "hammam-body-care"],
    applications: ["traditional-colour-cosmetics", "hammam", "facial-care"],
    formatType: "powder",
    featured: true,
    hasAuthenticPhoto: true,
    images: [
      "/images/products/aker-fassi-powder.webp",
      "/images/products/aker-fassi-powder-bulk.webp",
    ],
    packagingOptions: [
      "30g / 50g / 100g Glass or PET Jar",
      "500g / 1kg / 5kg Bulk Pouch",
    ],
    relatedSlugs: ["blue-nila-powder-stone", "moroccan-rose-water", "moroccan-black-soap"],
    relatedArticleSlugs: ["aker-fassi-powder-vs-matliya", "product-documentation-guide"],
    locales: {
      en: {
        name: "Aker Fassi Powder",
        h1: "Traditional Moroccan Aker Fassi Powder",
        seoTitle: "Moroccan Aker Fassi Powder | Traditional Colour Cosmetics",
        seoDescription:
          "Traditional Moroccan Aker Fassi crimson powder for colour-cosmetic and hammam formulations. Verified batch INCI, colourant suitability, and B2B supply.",
        shortDescription:
          "Concentrated crimson traditional Moroccan cosmetic powder for tinted balms, rose-water pastes, and hammam formulations.",
        overview: [
          "Aker Fassi Powder is a finely milled crimson cosmetic powder rooted in Moroccan beauty heritage—most notably associated with Fes and traditional bridal preparations. Unlike the clay-pot Matliya format (where pigment coats the interior of a terracotta vessel), loose Aker Fassi Powder provides direct, measurable dosing for cosmetic formulators, spas, and private-label brands.",
          "Because traditional Aker Fassi preparations on the Moroccan market vary—some combining botanical materials with natural or approved cosmetic colourants—we supply batch-level ingredient declarations and advise buyers to verify colourant suitability for their specific application (especially lip and cheek leave-on products versus rinse-off masks).",
        ],
        originAndIdentity:
          "Traditional Moroccan Aker Fassi loose powder supplied with batch-specific pigment and ingredient documentation.",
        compositionAndGrade:
          "Exact pigment and botanical composition is confirmed per batch specification sheet rather than assuming a single unverified poppy-and-pomegranate formula.",
        extractionOrPreparation:
          "Dried, finely milled, and sieved crimson powder ready for dispersion in aqueous floral waters, oils, or soap bases.",
        cosmeticApplications: [
          {
            title: "Tinted Lip and Cheek Bases (Subject to Colourant Verification)",
            description:
              "When verified for leave-on cosmetic colourant compliance in the target market, small percentages tint balms and rose-water cheek tints.",
          },
          {
            title: "Hammam Soap and Clay Blends",
            description:
              "Blended into Black Soap, Ghassoul, or Tabrima body pastes for traditional warm crimson coloration.",
          },
        ],
        characteristicsAndBenefits: [
          "Loose powder format allows exact weight-based formulation dosing compared with clay-pot formats.",
          "High tinting strength; small quantities produce rich rose-to-crimson hues.",
          "Batch INCI declaration provided to support EU/UK/US/GCC colourant compliance checks.",
        ],
        formatsAndPackaging: [
          "Retail and Private Label: 30 g, 50 g, and 100 g jars with sifter or inner seal.",
          "Bulk: 500 g, 1 kg, and 5 kg moisture-barrier bags.",
        ],
        qualityAndDocumentation: [
          "Batch INCI / pigment declaration, Technical Data Sheet (TDS), Safety Data Sheet (SDS), and colourant compliance guidance.",
        ],
        wholesalePurchasing: [
          "Supplied from 500 g trial quantities up to commercial bulk bags.",
        ],
        privateLabelOptions: [
          "Custom jars and pouches; label review recommended for colourant INCI listing.",
        ],
        usageAndPrecautions: [
          "Verify permitted cosmetic colourant status (e.g., EU Annex IV / US FDA colour additives) before marketing for lip or eye-area use.",
          "Handle carefully during blending as the concentrated pigment can stain textiles and porous surfaces.",
        ],
        storageGuidelines: "Store in tightly sealed, dry containers away from humidity and direct light.",
        specs: [
          { label: "Format", value: "Fine loose powder" },
          { label: "Color", value: "Deep crimson to ruby red" },
          { label: "Dispersion", value: "Dispersible in Rose Water, glycerin, oils, and soap bases" },
          { label: "Documentation", value: "Batch INCI, TDS, SDS on request" },
        ],
        faqs: [
          {
            question: "How does Aker Fassi Powder differ from the Matliya clay pot?",
            answer:
              "Aker Fassi Powder is a loose, weighable ingredient ideal for formulators and spa mixing, whereas Matliya is a terracotta pot coated on the inside with pigment for direct wet-brush pickup.",
          },
          {
            question: "Does all Aker Fassi contain only poppy petals and pomegranate peel?",
            answer:
              "Not always. Commercial formulations vary, so buyers should always inspect the batch ingredient list and colourant specification rather than relying on folklore alone.",
          },
        ],
        imageAlt: "Traditional Moroccan Aker Fassi crimson powder",
      },
      fr: {
        name: "Poudre d'Aker Fassi",
        h1: "Poudre Traditionnelle d'Aker Fassi Marocain",
        seoTitle: "Poudre d'Aker Fassi Marocain | Cosmétique Couleur Traditionnelle",
        seoDescription:
          "Poudre d'Aker Fassi marocain pour formulations teintées et soins hammam. Déclaration INCI par lot et contrôle des colorants.",
        shortDescription:
          "Poudre cosmétique rouge carmin traditionnelle du Maroc pour bases teintées, eaux florales et soins du hammam.",
        overview: [
          "La poudre d'Aker Fassi est un pigment traditionnel emblématique de la beauté marocaine. Contrairement au pot en terre cuite (Matliya), le format poudre libre permet un dosage précis au poids pour les laboratoires, spas et marques en marque blanche.",
          "La composition des préparations d'Aker Fassi pouvant varier selon les lots, nous fournissons la déclaration INCI exacte afin de vérifier la conformité des colorants avant toute application lèvres ou joues.",
        ],
        originAndIdentity: "Poudre d'Aker Fassi marocain fournie avec fiche d'ingrédients par lot.",
        compositionAndGrade: "Liste INCI et nature des pigments confirmées sur la fiche technique du lot.",
        extractionOrPreparation: "Séchage, broyage fin et tamisage pour dispersion rapide.",
        cosmeticApplications: [
          { title: "Soins Teintés (sous réserve de conformité)", description: "Teinte naturelle pour baumes ou eaux de rose après validation réglementaire des colorants." },
          { title: "Soins Hammam", description: "Incorporation dans le Savon Noir ou le Ghassoul." },
        ],
        characteristicsAndBenefits: [
          "Dosage précis en formulation comparé au format pot.",
          "Forte intensité colorante à faible pourcentage.",
        ],
        formatsAndPackaging: [
          "Marque blanche : pots 30 g, 50 g et 100 g.",
          "Vrac : sachets barrière 500 g, 1 kg et 5 kg.",
        ],
        qualityAndDocumentation: ["Déclaration INCI par lot, TDS et SDS."],
        wholesalePurchasing: ["Disponible dès 500 g en vrac."],
        privateLabelOptions: ["Pots personnalisés avec étiquetage conforme des colorants."],
        usageAndPrecautions: ["Vérifier l'autorisation des colorants pour les lèvres dans votre pays de destination. Peut tacher les textiles."],
        storageGuidelines: "Conserver au sec, hermétiquement fermé.",
        specs: [
          { label: "Format", value: "Poudre fine libre" },
          { label: "Couleur", value: "Rouge carmin profond" },
          { label: "Dispersion", value: "Eau de rose, glycérine, huiles et savons" },
        ],
        faqs: [
          {
            question: "Quelle différence avec le pot Matliya ?",
            answer: "La poudre libre se pèse facilement pour formuler, alors que la Matliya est un pot en terre cuite enduit de pigment.",
          },
        ],
        imageAlt: "Poudre rouge d'Aker Fassi marocain",
      },
      ar: {
        name: "مسحوق العكر الفاسي",
        h1: "مسحوق العكر الفاسي المغربي التقليدي",
        seoTitle: "مسحوق العكر الفاسي المغربي | مستحضرات التجميل التقليدية",
        seoDescription:
          "مسحوق العكر الفاسي المغربي للتركيبات التجميلية والحمام مع بيان المكونات INCI والتحقق من ملاءمة الصبغات.",
        shortDescription:
          "مسحوق تجميلي قرمزي مغربي تقليدي لتركيبات الحمام وماء الورد والمنتجات الملونة.",
        overview: [
          "يُعد مسحوق العكر الفاسي من أشهر المستحضرات التجميلية في التراث المغربي. وبخلاف الفخار المطلي (المطلية)، يتيح المسحوق الحر وزناً دقيقاً للمصانع والمنتجعات والعلامات التجارية.",
          "نحرص على تزويد المشترين ببيان المكونات والصبغات لكل دفعة للتحقق من ملاءمتها القانونية قبل استخدامها في منتجات الشفاه أو الخدود.",
        ],
        originAndIdentity: "مسحوق عكر فاسي مغربي مع توثيق المكونات لكل دفعة.",
        compositionAndGrade: "تُحدد التركيبة الدقيقة والصبغات في صحيفة المواصفات الخاصة بالدفعة.",
        extractionOrPreparation: "طحن ناعم ونخل دقيق لسهولة المزج في الماء والزيوت والصابون.",
        cosmeticApplications: [
          { title: "تركيبات ملونة (بعد التحقق التنظيمي)", description: "تلوين لطيف لماء الورد أو المرطبات بعد التأكد من ملاءمة الصبغة." },
          { title: "خلطات الحمام", description: "يُضاف بكميات صغيرة إلى الصابون البلدي أو الغاسول." },
        ],
        characteristicsAndBenefits: [
          "سهولة الوزن والدمج في التركيبات مقارنة بالفخار المطلي.",
          "قوة تلوين عالية بنسب استخدام صغيرة.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: عبوات 30 و50 و100 جم.",
          "الجملة: أكياس محكمة سعة 500 جم و1 كجم و5 كجم.",
        ],
        qualityAndDocumentation: ["بيان INCI، TDS وSDS لكل دفعة."],
        wholesalePurchasing: ["متاح بكميات جملة تبدأ من 500 جم."],
        privateLabelOptions: ["عبوات مخصصة مع مراجعة قائمة المكونات والصبغات."],
        usageAndPrecautions: ["يجب التحقق من اعتماد الصبغات لمنتجات الشفاه حسب السوق المستهدف."],
        storageGuidelines: "يُحفظ في عبوة جافة ومحكمة بعيداً عن الرطوبة.",
        specs: [
          { label: "الصيغة", value: "مسحوق ناعم حر" },
          { label: "اللون", value: "أحمر قرمزي داكن" },
          { label: "الانتشار", value: "يمتزج بماء الورد والغليسرين والزيوت والصابون" },
        ],
        faqs: [
          {
            question: "ما الفرق بين مسحوق العكر الفاسي والمطلية الفخارية؟",
            answer: "المسحوق الحر مناسب للوزن والتصنيع، بينما المطلية وعاء فخاري مطلي بالصبغة للاستخدام المباشر بالفرشاة المبللة.",
          },
        ],
        imageAlt: "مسحوق العكر الفاسي المغربي الأحمر",
      },
      es: {
        name: "Polvo de Aker Fassi",
        h1: "Polvo Tradicional de Aker Fassi Marroquí",
        seoTitle: "Polvo de Aker Fassi Marroquí | Cosmética Tradicional",
        seoDescription:
          "Polvo carmesí tradicional marroquí de Aker Fassi para formulaciones y hammam. Declaración INCI por lote y verificación de colorantes.",
        shortDescription:
          "Polvo cosmético carmesí tradicional de Marruecos para aguas florales tintadas, bálsamos y mezclas de hammam.",
        overview: [
          "El polvo de Aker Fassi es un colorante tradicional emblemático de Marruecos. A diferencia de la vasija de barro (Matliya), el formato en polvo suelto permite dosificar por peso en laboratorio y spa.",
        ],
        originAndIdentity: "Polvo de Aker Fassi marroquí con declaración de ingredientes por lote.",
        compositionAndGrade: "Composición exacta de pigmentos confirmada en la ficha técnica del lote.",
        extractionOrPreparation: "Secado, molienda fina y tamizado.",
        cosmeticApplications: [
          { title: "Mezclas de Hammam", description: "Añadido en pequeñas dosis a Jabón Negro o Ghassoul." },
        ],
        characteristicsAndBenefits: [
          "Dosificación exacta frente al formato en vasija.",
          "Alto poder tintóreo.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: tarros de 30 g, 50 g y 100 g.",
          "Granel: bolsas barrera de 500 g, 1 kg y 5 kg.",
        ],
        qualityAndDocumentation: ["Declaración INCI, TDS y SDS por lote."],
        wholesalePurchasing: ["Disponible desde 500 g a granel."],
        privateLabelOptions: ["Tarros personalizados con etiquetado de colorantes conforme."],
        usageAndPrecautions: ["Verificar la normativa de colorantes antes de su uso en labios."],
        storageGuidelines: "Conservar en envase seco y hermético.",
        specs: [
          { label: "Formato", value: "Polvo fino suelto" },
          { label: "Color", value: "Rojo carmesí profundo" },
          { label: "Dispersión", value: "Agua de rosa, glicerina, aceites y jabones" },
        ],
        faqs: [
          {
            question: "¿Diferencia entre polvo de Aker Fassi y Matliya?",
            answer: "El polvo suelto se pesa para formular; la Matliya es una vasija recubierta de pigmento.",
          },
        ],
        imageAlt: "Polvo tradicional marroquí de Aker Fassi",
      },
    },
};
